"""
SCRIPT QUE CORRE DENTRO DE BLENDER
==================================
No se ejecuta con el Python de la app sino con el de Blender:
    blender -b --factory-startup --python blender_proc.py -- trabajo.json

trabajo.json:
    {"glb": ruta, "salida": carpeta, "nombre": "arbol", "blend": true,
     "reducir": true, "caras": 5000, "topo": "quad" | "tri", "tex": 2048}

Pasos:
  1. importar el GLB y unir todo en un objeto ("<nombre>_original")
  2. (si reducir) copiar, unir vértices de las costuras UV, y:
       quad -> QuadriFlow (Blender) ; si falla: diezmar + unir triángulos
       tri  -> diezmar + triangular
     nuevas UV, y hornear con Cycles color (DIFFUSE) y normales del original al reducido
     exportar modelo_reducido.glb (siempre triángulos) y .fbx (conserva quads)
  3. (si blend) guardar modelo.blend con las texturas empaquetadas

Escribe líneas "@@{json}" que la app lee para mostrar el progreso. Licencia: GPL v3
"""
import bpy, bmesh, json, math, os, sys, time

args = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else sys.argv[1:]
A = json.load(open(args[0], encoding="utf-8"))
SAL = A["salida"]
T0 = time.time()


def log(etapa, **extra):
    print("@@" + json.dumps(dict(etapa=etapa, t=round(time.time() - T0, 1), **extra), ensure_ascii=False), flush=True)


def caras(ob):
    return len(ob.data.polygons)


def solo(ob):
    for o in bpy.context.view_layer.objects:
        o.select_set(False)
    ob.select_set(True)
    bpy.context.view_layer.objects.active = ob


def mover_a(ob, col):
    for c in list(ob.users_collection):
        c.objects.unlink(ob)
    col.objects.link(ob)


def preparar_gpu(escena):
    """Usa la GPU en Cycles si hay (OptiX/CUDA para NVIDIA, HIP para AMD, oneAPI para Intel)."""
    escena.render.engine = "CYCLES"
    try:
        pref = bpy.context.preferences.addons["cycles"].preferences
        for tipo in ("OPTIX", "CUDA", "HIP", "ONEAPI", "METAL"):
            try:
                pref.compute_device_type = tipo
            except Exception:
                continue
            pref.refresh_devices() if hasattr(pref, "refresh_devices") else pref.get_devices()
            gpus = [d for d in pref.devices if d.type == tipo]
            if gpus:
                for d in pref.devices:
                    d.use = d.type == tipo
                escena.cycles.device = "GPU"
                return tipo
        pref.compute_device_type = "NONE"
    except Exception:
        pass
    escena.cycles.device = "CPU"
    return "CPU"


def nueva_imagen(nombre, lado, datos):
    img = bpy.data.images.new(nombre, lado, lado, alpha=False, float_buffer=False)
    if datos:
        img.colorspace_settings.name = "Non-Color"
    return img


def guardar_imagen(img, ruta):
    img.filepath_raw = ruta
    img.file_format = "PNG"
    img.save()


# ---------------- importar ----------------
log("Abriendo el modelo en Blender")
bpy.ops.wm.read_factory_settings(use_empty=True)
escena = bpy.context.scene
bpy.ops.import_scene.gltf(filepath=A["glb"])
mallas = [o for o in escena.objects if o.type == "MESH"]
if not mallas:
    raise SystemExit("el GLB no tiene mallas")
for o in mallas:
    solo(o)
    bpy.ops.object.parent_clear(type="CLEAR_KEEP_TRANSFORM")
for o in [o for o in escena.objects if o.type != "MESH"]:
    bpy.data.objects.remove(o, do_unlink=True)
solo(mallas[0])
for o in mallas[1:]:
    o.select_set(True)
if len(mallas) > 1:
    bpy.ops.object.join()
alto = bpy.context.view_layer.objects.active
bpy.ops.object.transform_apply(location=False, rotation=True, scale=True)
nombre = A.get("nombre") or "modelo"
alto.name = alto.data.name = nombre + "_original"
col_o = bpy.data.collections.new("Original")
escena.collection.children.link(col_o)
mover_a(alto, col_o)
info = {"original": caras(alto)}

# ---------------- versión reducida ----------------
if A.get("reducir"):
    objetivo = max(100, int(A.get("caras", 5000)))
    quad = A.get("topo") == "quad"
    col_r = bpy.data.collections.new("Reducido")
    escena.collection.children.link(col_r)
    bajo = alto.copy()
    bajo.data = alto.data.copy()
    bajo.name = bajo.data.name = nombre + ("_quads" if quad else "_tris")
    col_r.objects.link(bajo)
    bajo.data.materials.clear()
    for capa in list(bajo.data.uv_layers):
        bajo.data.uv_layers.remove(capa)
    solo(bajo)
    # el GLB trae los vértices separados en las costuras de las UV: se vuelven a unir
    # (sin esto la malla tiene huecos y QuadriFlow falla)
    bpy.ops.object.mode_set(mode="EDIT")
    bpy.ops.mesh.select_all(action="SELECT")
    bpy.ops.mesh.remove_doubles(threshold=max(bajo.dimensions) * 1e-5)
    bpy.ops.object.mode_set(mode="OBJECT")

    def diezmar(meta_tris):
        n = caras(bajo)
        if n > meta_tris:
            m = bajo.modifiers.new("diezmar", "DECIMATE")
            m.decimate_type = "COLLAPSE"
            m.ratio = meta_tris / n
            m.use_collapse_triangulate = True
            bpy.ops.object.modifier_apply(modifier=m.name)

    metodo = "triangulos"
    if quad:
        log("Remallando a cuadriláteros (QuadriFlow)", caras=caras(bajo))
        diezmar(max(objetivo * 20, 60000))          # acelera QuadriFlow en mallas enormes
        antes = caras(bajo)
        try:
            r = bpy.ops.object.quadriflow_remesh(mode="FACES", target_faces=objetivo, use_mesh_symmetry=False,
                                                 use_preserve_sharp=False, use_preserve_boundary=True,
                                                 smooth_normals=False, seed=0)
            ok = "FINISHED" in r and caras(bajo) != antes and caras(bajo) > 0
        except Exception as e:
            print("quadriflow:", e)
            ok = False
        if ok:
            metodo = "quadriflow"
        else:
            log("QuadriFlow no pudo; uso diezmado + unir triángulos")
            diezmar(objetivo * 2)
            bpy.ops.object.mode_set(mode="EDIT")
            bpy.ops.mesh.select_all(action="SELECT")
            bpy.ops.mesh.tris_convert_to_quads(face_threshold=math.radians(40), shape_threshold=math.radians(40))
            bpy.ops.object.mode_set(mode="OBJECT")
            metodo = "tris_a_quads"
    else:
        log("Reduciendo triángulos", caras=caras(bajo))
        diezmar(objetivo)
        m = bajo.modifiers.new("triangular", "TRIANGULATE")
        bpy.ops.object.modifier_apply(modifier=m.name)

    # limpieza + UV
    log("Desplegando UV")
    bpy.ops.object.mode_set(mode="EDIT")
    bpy.ops.mesh.select_all(action="SELECT")
    bpy.ops.mesh.delete_loose()
    bpy.ops.mesh.select_all(action="SELECT")
    bpy.ops.uv.smart_project(angle_limit=math.radians(66), island_margin=0.004, scale_to_bounds=False)
    bpy.ops.object.mode_set(mode="OBJECT")
    bpy.ops.object.shade_smooth()

    # material nuevo con las texturas horneadas
    lado = int(A.get("tex", 2048))
    img_c = nueva_imagen(bajo.name + "_color", lado, False)
    img_n = nueva_imagen(bajo.name + "_normal", lado, True)
    mat = bpy.data.materials.new(bajo.name + "_mat")
    mat.use_nodes = True
    nt = mat.node_tree
    bsdf = next(n for n in nt.nodes if n.type == "BSDF_PRINCIPLED")
    bsdf.inputs["Metallic"].default_value = 0.0
    bsdf.inputs["Roughness"].default_value = 0.9
    n_c = nt.nodes.new("ShaderNodeTexImage"); n_c.image = img_c; n_c.location = (-500, 250)
    n_n = nt.nodes.new("ShaderNodeTexImage"); n_n.image = img_n; n_n.location = (-500, -150)
    n_map = nt.nodes.new("ShaderNodeNormalMap"); n_map.location = (-220, -150)
    bajo.data.materials.append(mat)

    # el original sin metal para que el color base se hornee completo
    for m in alto.data.materials:
        if m and m.use_nodes:
            for n in m.node_tree.nodes:
                if n.type == "BSDF_PRINCIPLED":
                    s = n.inputs["Metallic"]
                    for l in list(s.links):
                        m.node_tree.links.remove(l)
                    s.default_value = 0.0

    dispositivo = preparar_gpu(escena)
    escena.cycles.samples = 4
    b = escena.render.bake
    b.use_selected_to_active = True
    diag = max(alto.dimensions) or 1.0
    b.cage_extrusion = diag * 0.015
    b.max_ray_distance = diag * 0.05
    b.margin = 8
    alto.hide_set(False); alto.hide_render = False
    solo(bajo)
    alto.select_set(True)
    bpy.context.view_layer.objects.active = bajo

    def hornear(nodo, tipo, **kw):
        for n in nt.nodes:
            n.select = False
        nodo.select = True
        nt.nodes.active = nodo
        bpy.ops.object.bake(type=tipo, **kw)

    log("Horneando color (%s)" % dispositivo)
    hornear(n_c, "DIFFUSE", pass_filter={"COLOR"})
    log("Horneando normales (%s)" % dispositivo)
    hornear(n_n, "NORMAL", normal_space="TANGENT")

    nt.links.new(n_c.outputs["Color"], bsdf.inputs["Base Color"])
    nt.links.new(n_n.outputs["Color"], n_map.inputs["Color"])
    nt.links.new(n_map.outputs["Normal"], bsdf.inputs["Normal"])
    guardar_imagen(img_c, os.path.join(SAL, "reducido_color.png"))
    guardar_imagen(img_n, os.path.join(SAL, "reducido_normal.png"))

    # conteo final
    me = bajo.data
    q = sum(1 for p in me.polygons if len(p.vertices) == 4)
    t = sum(1 for p in me.polygons if len(p.vertices) == 3)
    info.update(reducido=len(me.polygons), quads=q, tris=t, ngons=len(me.polygons) - q - t,
                vertices=len(me.vertices), metodo=metodo, dispositivo=dispositivo)

    log("Exportando versión reducida")
    solo(bajo)
    try:
        bpy.ops.export_scene.gltf(filepath=os.path.join(SAL, "modelo_reducido.glb"), export_format="GLB",
                                  use_selection=True, export_apply=True)
    except Exception as e:
        info["error_glb"] = str(e)[:200]
    try:  # FBX conserva los cuadriláteros (el GLB siempre se guarda en triángulos)
        bpy.ops.export_scene.fbx(filepath=os.path.join(SAL, "modelo_reducido.fbx"), use_selection=True,
                                 path_mode="COPY", embed_textures=True, mesh_smooth_type="FACE")
    except Exception as e:
        info["error_fbx"] = str(e)[:200]
    # en el .blend el original queda oculto
    col_o.hide_viewport = False
    alto.hide_set(True)
    alto.hide_render = True
    escena.render.engine = "BLENDER_EEVEE_NEXT" if "BLENDER_EEVEE_NEXT" in [
        e.identifier for e in bpy.types.RenderSettings.bl_rna.properties["engine"].enum_items] else "BLENDER_EEVEE"

# ---------------- .blend ----------------
if A.get("blend", True):
    log("Guardando .blend")
    try:
        bpy.ops.file.pack_all()
    except Exception:
        pass
    bpy.ops.wm.save_as_mainfile(filepath=os.path.join(SAL, "modelo.blend"), compress=True)

with open(os.path.join(SAL, "blender.json"), "w", encoding="utf-8") as f:
    json.dump(info, f, ensure_ascii=False, indent=1)
log("Listo", fin=info)
