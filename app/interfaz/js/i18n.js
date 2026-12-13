// Forja 3D - idiomas. Licencia: GPL v3
// Cada fila: [español (original), English, Português, Français, Deutsch, 日本語, 中文]
// {0}, {1}… son partes variables: también se traducen si están en la tabla.
const IDIOMAS = [["es", "Español"], ["en", "English"], ["pt", "Português"], ["fr", "Français"], ["de", "Deutsch"], ["ja", "日本語"], ["zh", "中文"]];
const FILAS = [
// --- barra superior y menús ---
["Archivo", "File", "Arquivo", "Fichier", "Datei", "ファイル", "文件"],
["Editar", "Edit", "Editar", "Édition", "Bearbeiten", "編集", "编辑"],
["Ayuda", "Help", "Ajuda", "Aide", "Hilfe", "ヘルプ", "帮助"],
["Abrir carpeta de salidas", "Open output folder", "Abrir pasta de saídas", "Ouvrir le dossier de sortie", "Ausgabeordner öffnen", "出力フォルダーを開く", "打开输出文件夹"],
["Nuevo (limpiar imágenes)", "New (clear images)", "Novo (limpar imagens)", "Nouveau (vider les images)", "Neu (Bilder leeren)", "新規（画像をクリア）", "新建（清除图片）"],
["Preferencias…", "Preferences…", "Preferências…", "Préférences…", "Einstellungen…", "プリファレンス…", "偏好设置…"],
["Acerca de Forja 3D", "About Forja 3D", "Sobre o Forja 3D", "À propos de Forja 3D", "Über Forja 3D", "Forja 3D について", "关于 Forja 3D"],
["Generar", "Generate", "Gerar", "Générer", "Erzeugen", "生成", "生成"],
["Preferencias", "Preferences", "Preferências", "Préférences", "Einstellungen", "プリファレンス", "偏好设置"],
["Idioma", "Language", "Idioma", "Langue", "Sprache", "言語", "语言"],
// --- motor ---
["Motor: iniciando…", "Engine: starting…", "Motor: iniciando…", "Moteur : démarrage…", "Engine: startet…", "エンジン：起動中…", "引擎：启动中…"],
["Motor apagado", "Engine off", "Motor desligado", "Moteur arrêté", "Engine aus", "エンジン停止", "引擎已关闭"],
["Motor iniciando…", "Engine starting…", "Motor iniciando…", "Démarrage du moteur…", "Engine startet…", "エンジン起動中…", "引擎启动中…"],
["Motor listo", "Engine ready", "Motor pronto", "Moteur prêt", "Engine bereit", "エンジン準備完了", "引擎就绪"],
["Motor con error", "Engine error", "Erro no motor", "Erreur du moteur", "Engine-Fehler", "エンジンエラー", "引擎出错"],
["App cerrada", "App closed", "App fechado", "Application fermée", "App geschlossen", "アプリ終了", "应用已关闭"],
["Motor", "Engine", "Motor", "Moteur", "Engine", "エンジン", "引擎"],
["{0} – {1}", "{0} – {1}", "{0} – {1}", "{0} – {1}", "{0} – {1}", "{0} – {1}", "{0} – {1}"],
// --- propiedades ---
["Propiedades", "Properties", "Propriedades", "Propriétés", "Eigenschaften", "プロパティ", "属性"],
["Modo", "Mode", "Modo", "Mode", "Modus", "モード", "模式"],
["1 imagen", "1 image", "1 imagem", "1 image", "1 Bild", "画像1枚", "1 张图片"],
["Varias vistas", "Multiple views", "Várias vistas", "Plusieurs vues", "Mehrere Ansichten", "複数ビュー", "多视图"],
["Más fiel a la imagen", "More faithful to the image", "Mais fiel à imagem", "Plus fidèle à l'image", "Bildgetreuer", "画像により忠実", "更贴近图片"],
["Original de Microsoft", "Microsoft's original", "Original da Microsoft", "Original de Microsoft", "Original von Microsoft", "Microsoft のオリジナル", "微软原版"],
["Una imagen de frente. La IA imagina lo que no se ve.", "One front image. The AI imagines what can't be seen.", "Uma imagem de frente. A IA imagina o que não se vê.", "Une image de face. L'IA imagine ce qu'on ne voit pas.", "Ein Frontbild. Die KI erfindet, was man nicht sieht.", "正面画像1枚。見えない部分はAIが想像します。", "一张正面图片。看不到的部分由 AI 推测。"],
["Frente + 1 a 3 vistas más, misma escala y centradas, giradas 90°. Más fiel por detrás.", "Front + 1 to 3 more views, same scale and centered, rotated 90°. More faithful from behind.", "Frente + 1 a 3 vistas, mesma escala e centradas, giradas 90°. Mais fiel por trás.", "Face + 1 à 3 vues de plus, même échelle et centrées, tournées de 90°. Plus fidèle de dos.", "Vorderseite + 1 bis 3 weitere Ansichten, gleiche Größe, zentriert, um 90° gedreht. Hinten genauer.", "正面＋1〜3ビュー。同じ縮尺で中央に、90°ずつ回転。背面がより正確に。", "正面 + 1 到 3 个视图，比例相同并居中，每个旋转 90°。背面更准确。"],
["Imágenes", "Images", "Imagens", "Images", "Bilder", "画像", "图片"],
["Frente", "Front", "Frente", "Face", "Vorne", "正面", "正面"],
["Izquierda", "Left", "Esquerda", "Gauche", "Links", "左", "左"],
["Atrás", "Back", "Trás", "Arrière", "Hinten", "背面", "背面"],
["Derecha", "Right", "Direita", "Droite", "Rechts", "右", "右"],
["Soltar o clic", "Drop or click", "Solte ou clique", "Déposer ou cliquer", "Ablegen oder klicken", "ドロップまたはクリック", "拖放或点击"],
["Quitar", "Remove", "Remover", "Retirer", "Entfernen", "削除", "移除"],
["transparencia", "transparency", "transparência", "transparence", "Transparenz", "透過", "透明"],
["Son fotos reales (calcular cámara)", "They are real photos (estimate camera)", "São fotos reais (calcular câmera)", "Ce sont de vraies photos (calculer la caméra)", "Echte Fotos (Kamera berechnen)", "実写写真（カメラを推定）", "真实照片（估算相机）"],
["Calidad", "Quality", "Qualidade", "Qualité", "Qualität", "品質", "质量"],
["Rápida", "Fast", "Rápida", "Rapide", "Schnell", "高速", "快速"],
["Equilibrada", "Balanced", "Equilibrada", "Équilibrée", "Ausgewogen", "バランス", "均衡"],
["Máxima", "Maximum", "Máxima", "Maximale", "Maximal", "最高", "最高"],
["rapida", "fast", "rápida", "rapide", "schnell", "高速", "快速"],
["equilibrada", "balanced", "equilibrada", "équilibrée", "ausgewogen", "バランス", "均衡"],
["maxima", "maximum", "máxima", "maximale", "maximal", "最高", "最高"],
["Forma 1024 · textura 2K", "Shape 1024 · 2K texture", "Forma 1024 · textura 2K", "Forme 1024 · texture 2K", "Form 1024 · Textur 2K", "形状 1024・テクスチャ 2K", "形状 1024 · 纹理 2K"],
["Forma 1280 · textura 2K", "Shape 1280 · 2K texture", "Forma 1280 · textura 2K", "Forme 1280 · texture 2K", "Form 1280 · Textur 2K", "形状 1280・テクスチャ 2K", "形状 1280 · 纹理 2K"],
["Forma 1536 · textura 4K", "Shape 1536 · 4K texture", "Forma 1536 · textura 4K", "Forme 1536 · texture 4K", "Form 1536 · Textur 4K", "形状 1536・テクスチャ 4K", "形状 1536 · 纹理 4K"],
["{0} · recomendada para tu PC", "{0} · recommended for your PC", "{0} · recomendada para seu PC", "{0} · recommandée pour ton PC", "{0} · empfohlen für deinen PC", "{0}・このPCに推奨", "{0} · 推荐用于你的电脑"],
["Recomendada para tu PC", "Recommended for your PC", "Recomendada para seu PC", "Recommandée pour ton PC", "Empfohlen für deinen PC", "このPCに推奨", "推荐用于你的电脑"],
["Tu tarjeta no tiene memoria suficiente", "Your graphics card doesn't have enough memory", "Sua placa não tem memória suficiente", "Ta carte n'a pas assez de mémoire", "Deine Grafikkarte hat zu wenig Speicher", "グラフィックカードのメモリが足りません", "你的显卡显存不足"],
["Caras", "Faces", "Faces", "Faces", "Flächen", "面数", "面数"],
["20 mil · móvil", "20k · mobile", "20 mil · celular", "20 k · mobile", "20 Tsd. · Mobil", "2万・モバイル", "2 万 · 手机"],
["50 mil · juego PC", "50k · PC game", "50 mil · jogo PC", "50 k · jeu PC", "50 Tsd. · PC-Spiel", "5万・PCゲーム", "5 万 · 电脑游戏"],
["150 mil · render", "150k · render", "150 mil · render", "150 k · rendu", "150 Tsd. · Rendering", "15万・レンダー", "15 万 · 渲染"],
["400 mil · detalle", "400k · detail", "400 mil · detalhe", "400 k · détail", "400 Tsd. · Detail", "40万・高精細", "40 万 · 细节"],
["700 mil · impresión 3D", "700k · 3D printing", "700 mil · impressão 3D", "700 k · impression 3D", "700 Tsd. · 3D-Druck", "70万・3Dプリント", "70 万 · 3D 打印"],
["Semilla", "Seed", "Semente", "Graine", "Seed", "シード", "种子"],
["Al azar", "Random", "Aleatório", "Aléatoire", "Zufällig", "ランダム", "随机"],
["Color y material", "Color and material", "Cor e material", "Couleur et matériau", "Farbe und Material", "カラーとマテリアル", "颜色与材质"],
["Igualar colores a la imagen", "Match colors to the image", "Igualar cores à imagem", "Aligner les couleurs sur l'image", "Farben an das Bild angleichen", "色を画像に合わせる", "颜色匹配图片"],
["Fuerza", "Strength", "Força", "Force", "Stärke", "強さ", "强度"],
["Material mate (sin metal)", "Matte material (no metal)", "Material fosco (sem metal)", "Matériau mat (sans métal)", "Mattes Material (ohne Metall)", "マット素材（金属なし）", "哑光材质（无金属）"],
["El metal refleja el entorno y tiñe el color. Para arte estilizado déjalo activado.", "Metal reflects the environment and tints the color. Keep it on for stylized art.", "O metal reflete o ambiente e tinge a cor. Para arte estilizada, deixe ativado.", "Le métal reflète l'environnement et teinte la couleur. Laisse-le activé pour l'art stylisé.", "Metall spiegelt die Umgebung und färbt. Für stilisierte Kunst aktiviert lassen.", "金属は周囲を映して色を変えます。様式化したアートでは有効のままに。", "金属会反射环境并改变颜色。风格化作品请保持开启。"],
["Exportar", "Export", "Exportar", "Exporter", "Exportieren", "エクスポート", "导出"],
["Archivo .blend", ".blend file", "Arquivo .blend", "Fichier .blend", ".blend-Datei", ".blend ファイル", ".blend 文件"],
["Versión reducida (low poly)", "Reduced version (low poly)", "Versão reduzida (low poly)", "Version réduite (low poly)", "Reduzierte Version (Low Poly)", "軽量版（ローポリ）", "精简版（低多边形）"],
["Topología", "Topology", "Topologia", "Topologie", "Topologie", "トポロジー", "拓扑"],
["Triángulos", "Triangles", "Triângulos", "Triangles", "Dreiecke", "三角形", "三角面"],
["Cuadriláteros", "Quads", "Quadriláteros", "Quads", "Vierecke", "四角形", "四边面"],
["triángulos", "triangles", "triângulos", "triangles", "Dreiecke", "三角形", "三角面"],
["Textura", "Texture", "Textura", "Texture", "Textur", "テクスチャ", "纹理"],
["Cuadriláteros: QuadriFlow de Blender. El color y el relieve se hornean del modelo original. El GLB siempre guarda triángulos; los cuadriláteros se conservan en el .blend y el .fbx.", "Quads: Blender's QuadriFlow. Color and relief are baked from the original model. GLB always stores triangles; quads are kept in the .blend and .fbx.", "Quadriláteros: QuadriFlow do Blender. Cor e relevo são assados do modelo original. O GLB sempre salva triângulos; os quads ficam no .blend e no .fbx.", "Quads : QuadriFlow de Blender. La couleur et le relief sont cuits depuis le modèle original. Le GLB garde toujours des triangles ; les quads restent dans le .blend et le .fbx.", "Vierecke: QuadriFlow von Blender. Farbe und Relief werden vom Original gebacken. GLB speichert immer Dreiecke; Vierecke bleiben in .blend und .fbx.", "四角形：Blender の QuadriFlow。色と凹凸は元のモデルからベイク。GLB は常に三角形で保存され、四角形は .blend と .fbx に残ります。", "四边面：使用 Blender 的 QuadriFlow。颜色和凹凸从原模型烘焙。GLB 始终保存为三角面；四边面保留在 .blend 和 .fbx 中。"],
["Blender: {0}", "Blender: {0}", "Blender: {0}", "Blender : {0}", "Blender: {0}", "Blender：{0}", "Blender：{0}"],
["No encuentro Blender: indícalo en Editar › Preferencias para crear .blend y versiones reducidas.", "Blender not found: set it in Edit › Preferences to create .blend files and reduced versions.", "Blender não encontrado: indique em Editar › Preferências para criar .blend e versões reduzidas.", "Blender introuvable : indique-le dans Édition › Préférences pour créer des .blend et des versions réduites.", "Blender nicht gefunden: in Bearbeiten › Einstellungen angeben, um .blend und reduzierte Versionen zu erstellen.", "Blender が見つかりません。編集 › プリファレンスで指定すると .blend と軽量版を作れます。", "未找到 Blender：请在 编辑 › 偏好设置 中指定，以创建 .blend 和精简版。"],
["Salida", "Output", "Saída", "Sortie", "Ausgabe", "出力", "输出"],
["Nombre", "Name", "Nome", "Nom", "Name", "名前", "名称"],
["arbol_cerezo", "cherry_tree", "cerejeira", "cerisier", "kirschbaum", "sakura_no_ki", "樱桃树"],
["Generar modelo 3D", "Generate 3D model", "Gerar modelo 3D", "Générer le modèle 3D", "3D-Modell erzeugen", "3Dモデルを生成", "生成 3D 模型"],
["Cancelar", "Cancel", "Cancelar", "Annuler", "Abbrechen", "キャンセル", "取消"],
// --- visor ---
["Visor 3D", "3D Viewport", "Visor 3D", "Vue 3D", "3D-Ansicht", "3Dビューポート", "3D 视图"],
["Tono", "Tone", "Tom", "Tonalité", "Tonwert", "トーン", "色调"],
["Exposición", "Exposure", "Exposição", "Exposition", "Belichtung", "露出", "曝光"],
["Luz de estudio / plana", "Studio / flat light", "Luz de estúdio / plana", "Lumière studio / plate", "Studio- / Flachlicht", "スタジオ／フラットライト", "工作室 / 平光"],
["Girar solo", "Auto-rotate", "Girar sozinho", "Rotation auto", "Automatisch drehen", "自動回転", "自动旋转"],
["Ver", "View", "Ver", "Voir", "Ansicht", "表示", "查看"],
["Final", "Final", "Final", "Final", "Final", "最終", "最终"],
["Sin ajuste de color", "No color adjustment", "Sem ajuste de cor", "Sans réglage des couleurs", "Ohne Farbanpassung", "色補正なし", "未调色"],
["Reducido", "Reduced", "Reduzido", "Réduit", "Reduziert", "軽量版", "精简版"],
["Perspectiva usuario", "User Perspective", "Perspectiva do usuário", "Perspective utilisateur", "Benutzerperspektive", "ユーザー・透視投影", "用户透视"],
["(sin modelo)", "(no model)", "(sem modelo)", "(aucun modèle)", "(kein Modell)", "（モデルなし）", "（无模型）"],
["Genera o elige un modelo de la lista", "Generate or pick a model from the list", "Gere ou escolha um modelo da lista", "Génère ou choisis un modèle dans la liste", "Erzeuge oder wähle ein Modell aus der Liste", "生成するか一覧からモデルを選択", "生成或从列表中选择模型"],
["Descargar GLB", "Download GLB", "Baixar GLB", "Télécharger le GLB", "GLB herunterladen", "GLB をダウンロード", "下载 GLB"],
["Abrir carpeta", "Open folder", "Abrir pasta", "Ouvrir le dossier", "Ordner öffnen", "フォルダーを開く", "打开文件夹"],
// --- esquema e información ---
["Esquema", "Outliner", "Outliner", "Outliner", "Outliner", "アウトライナー", "大纲视图"],
["Colección «salidas»", "Collection “salidas”", "Coleção «salidas»", "Collection « salidas »", "Sammlung „salidas“", "コレクション「salidas」", "集合“salidas”"],
["vacía", "empty", "vazia", "vide", "leer", "空", "空"],
["Información", "Information", "Informação", "Informations", "Information", "情報", "信息"],
["Elige un modelo.", "Pick a model.", "Escolha um modelo.", "Choisis un modèle.", "Wähle ein Modell.", "モデルを選択してください。", "请选择一个模型。"],
["Fecha", "Date", "Data", "Date", "Datum", "日付", "日期"],
["Vistas", "Views", "Vistas", "Vues", "Ansichten", "ビュー", "视图"],
["Color", "Color", "Cor", "Couleur", "Farbe", "カラー", "颜色"],
["Tiempo", "Time", "Tempo", "Temps", "Zeit", "時間", "时间"],
["Método", "Method", "Método", "Méthode", "Methode", "方式", "方法"],
["Pixal3D multivista", "Pixal3D multi-view", "Pixal3D multivista", "Pixal3D multivue", "Pixal3D Mehrfachansicht", "Pixal3D マルチビュー", "Pixal3D 多视图"],
["original", "original", "original", "original", "original", "元のまま", "原始"],
["igualado {0}%", "matched {0}%", "igualado {0}%", "aligné {0} %", "angeglichen {0} %", "補正 {0}%", "已匹配 {0}%"],
["{0} quads · {1} tris", "{0} quads · {1} tris", "{0} quads · {1} tris", "{0} quads · {1} tris", "{0} Vierecke · {1} Dreiecke", "四角形 {0}・三角形 {1}", "{0} 四边面 · {1} 三角面"],
["{0} caras", "{0} faces", "{0} faces", "{0} faces", "{0} Flächen", "{0} 面", "{0} 面"],
["Unir triángulos", "Join triangles", "Unir triângulos", "Joindre les triangles", "Dreiecke verbinden", "三角形を結合", "合并三角面"],
["Diezmado", "Decimate", "Dizimação", "Décimation", "Dezimieren", "ポリゴン削減", "减面"],
["Reducido GLB", "Reduced GLB", "GLB reduzido", "GLB réduit", "Reduziertes GLB", "軽量版 GLB", "精简版 GLB"],
["Reducido FBX", "Reduced FBX", "FBX reduzido", "FBX réduit", "Reduziertes FBX", "軽量版 FBX", "精简版 FBX"],
["Crear .blend / reducido con «Exportar»", "Create .blend / reduced with “Export”", "Criar .blend / reduzido com «Exportar»", "Créer .blend / réduit avec « Exporter »", ".blend / reduziert mit „Exportieren“ erstellen", "「エクスポート」設定で .blend／軽量版を作成", "按“导出”设置创建 .blend / 精简版"],
["Borrar", "Delete", "Apagar", "Supprimer", "Löschen", "削除", "删除"],
["¿Borrar {0}?", "Delete {0}?", "Apagar {0}?", "Supprimer {0} ?", "{0} löschen?", "{0} を削除しますか？", "删除 {0}？"],
// --- barra de estado ---
["Hardware sin configurar (Editar › Preferencias)", "Hardware not set (Edit › Preferences)", "Hardware não configurado (Editar › Preferências)", "Matériel non configuré (Édition › Préférences)", "Hardware nicht eingestellt (Bearbeiten › Einstellungen)", "ハードウェア未設定（編集 › プリファレンス）", "未配置硬件（编辑 › 偏好设置）"],
["{0} · RAM {1} GB · {2} núcleos", "{0} · RAM {1} GB · {2} cores", "{0} · RAM {1} GB · {2} núcleos", "{0} · RAM {1} Go · {2} cœurs", "{0} · RAM {1} GB · {2} Kerne", "{0}・RAM {1} GB・{2} コア", "{0} · 内存 {1} GB · {2} 核"],
["Sin GPU", "No GPU", "Sem GPU", "Sans GPU", "Keine GPU", "GPUなし", "无 GPU"],
["Opciones: {0}", "Options: {0}", "Opções: {0}", "Options : {0}", "Optionen: {0}", "オプション：{0}", "选项：{0}"],
// --- preferencias ---
["Preferencias de Forja 3D", "Forja 3D Preferences", "Preferências do Forja 3D", "Préférences de Forja 3D", "Forja 3D Einstellungen", "Forja 3D プリファレンス", "Forja 3D 偏好设置"],
["Sistema", "System", "Sistema", "Système", "System", "システム", "系统"],
["Interfaz", "Interface", "Interface", "Interface", "Oberfläche", "インターフェース", "界面"],
["Acerca de", "About", "Sobre", "À propos", "Über", "情報", "关于"],
["🔍 Detectar mi hardware", "🔍 Detect my hardware", "🔍 Detectar meu hardware", "🔍 Détecter mon matériel", "🔍 Meine Hardware erkennen", "🔍 ハードウェアを検出", "🔍 检测我的硬件"],
["Detectando…", "Detecting…", "Detectando…", "Détection…", "Erkenne…", "検出中…", "检测中…"],
["Detectado: {0}. Revisa y guarda.", "Detected: {0}. Check and save.", "Detectado: {0}. Revise e salve.", "Détecté : {0}. Vérifie et enregistre.", "Erkannt: {0}. Prüfen und speichern.", "検出：{0}。確認して保存してください。", "已检测：{0}。请检查并保存。"],
["Detectado: {0}", "Detected: {0}", "Detectado: {0}", "Détecté : {0}", "Erkannt: {0}", "検出：{0}", "已检测：{0}"],
["No se pudo detectar ({0}). Elige a mano.", "Couldn't detect ({0}). Choose manually.", "Não foi possível detectar ({0}). Escolha manualmente.", "Détection impossible ({0}). Choisis à la main.", "Erkennung fehlgeschlagen ({0}). Bitte manuell wählen.", "検出できません（{0}）。手動で選んでください。", "无法检测（{0}）。请手动选择。"],
["solo en Windows", "Windows only", "só no Windows", "Windows uniquement", "nur unter Windows", "Windows のみ", "仅限 Windows"],
["Tarjeta gráfica", "Graphics card", "Placa de vídeo", "Carte graphique", "Grafikkarte", "グラフィックカード", "显卡"],
["Marca", "Brand", "Marca", "Marque", "Marke", "メーカー", "品牌"],
["Sin tarjeta dedicada", "No dedicated card", "Sem placa dedicada", "Pas de carte dédiée", "Keine dedizierte Karte", "専用カードなし", "无独立显卡"],
["Otra (escribe la VRAM)", "Other (type the VRAM)", "Outra (digite a VRAM)", "Autre (saisis la VRAM)", "Andere (VRAM eingeben)", "その他（VRAM を入力）", "其他（输入显存）"],
["Portátil / estación", "Laptop / workstation", "Notebook / estação", "Portable / station", "Laptop / Workstation", "ノート／ワークステーション", "笔记本 / 工作站"],
["Modelo", "Model", "Modelo", "Modèle", "Modell", "モデル", "型号"],
["Procesador", "Processor", "Processador", "Processeur", "Prozessor", "プロセッサー", "处理器"],
["Serie", "Series", "Série", "Série", "Serie", "シリーズ", "系列"],
["Núcleos", "Cores", "Núcleos", "Cœurs", "Kerne", "コア数", "核心数"],
["Pentium / Celeron / otro", "Pentium / Celeron / other", "Pentium / Celeron / outro", "Pentium / Celeron / autre", "Pentium / Celeron / andere", "Pentium／Celeron／その他", "奔腾 / 赛扬 / 其他"],
["Athlon / otro", "Athlon / other", "Athlon / outro", "Athlon / autre", "Athlon / andere", "Athlon／その他", "Athlon / 其他"],
["Buscar", "Search", "Procurar", "Chercher", "Suchen", "検索", "查找"],
["Encontrados", "Found", "Encontrados", "Trouvés", "Gefunden", "検出結果", "已找到"],
["No encontré Blender", "Blender not found", "Blender não encontrado", "Blender introuvable", "Blender nicht gefunden", "Blender が見つかりません", "未找到 Blender"],
["Se usa para crear el .blend y la versión reducida. Vacío = el más nuevo que encuentre.", "Used to create the .blend and the reduced version. Empty = the newest one found.", "Usado para criar o .blend e a versão reduzida. Vazio = o mais novo encontrado.", "Sert à créer le .blend et la version réduite. Vide = le plus récent trouvé.", "Für .blend und reduzierte Version. Leer = neueste gefundene Version.", ".blend と軽量版の作成に使います。空欄なら見つかった最新版を使用。", "用于创建 .blend 和精简版。留空 = 使用找到的最新版本。"],
["Memoria RAM", "RAM", "Memória RAM", "Mémoire RAM", "Arbeitsspeicher", "メモリ (RAM)", "内存"],
["Total", "Total", "Total", "Total", "Gesamt", "合計", "总计"],
["Recomendación", "Recommendation", "Recomendação", "Recommandation", "Empfehlung", "推奨", "建议"],
["Guardar preferencias", "Save preferences", "Salvar preferências", "Enregistrer les préférences", "Einstellungen speichern", "プリファレンスを保存", "保存偏好设置"],
["Preferencias guardadas.", "Preferences saved.", "Preferências salvas.", "Préférences enregistrées.", "Einstellungen gespeichert.", "プリファレンスを保存しました。", "偏好设置已保存。"],
["Preferencias guardadas. El motor se está reiniciando con las nuevas opciones de memoria.", "Preferences saved. The engine is restarting with the new memory options.", "Preferências salvas. O motor está reiniciando com as novas opções de memória.", "Préférences enregistrées. Le moteur redémarre avec les nouvelles options de mémoire.", "Einstellungen gespeichert. Die Engine startet mit den neuen Speicheroptionen neu.", "保存しました。新しいメモリ設定でエンジンを再起動しています。", "已保存。引擎正在使用新的内存选项重启。"],
["Motor 3D (ComfyUI)", "3D engine (ComfyUI)", "Motor 3D (ComfyUI)", "Moteur 3D (ComfyUI)", "3D-Engine (ComfyUI)", "3Dエンジン（ComfyUI）", "3D 引擎（ComfyUI）"],
["Estado", "Status", "Estado", "État", "Status", "状態", "状态"],
["Paquete", "Package", "Pacote", "Paquet", "Paket", "パッケージ", "软件包"],
["Opciones", "Options", "Opções", "Options", "Optionen", "オプション", "选项"],
["ninguna", "none", "nenhuma", "aucune", "keine", "なし", "无"],
["El motor se reinicia solo cuando cambias el hardware y eso cambia sus opciones de memoria.", "The engine restarts only when a hardware change alters its memory options.", "O motor reinicia só quando a mudança de hardware altera as opções de memória.", "Le moteur ne redémarre que si un changement de matériel modifie ses options de mémoire.", "Die Engine startet nur neu, wenn eine Hardwareänderung ihre Speicheroptionen ändert.", "ハードウェア変更でメモリ設定が変わる場合のみエンジンを再起動します。", "仅当硬件更改影响内存选项时引擎才会重启。"],
["Imagen a modelo 3D en tu propio PC, sin internet ni cuentas.", "Image to 3D model on your own PC, no internet or accounts.", "Imagem para modelo 3D no seu PC, sem internet nem contas.", "Image vers modèle 3D sur ton PC, sans internet ni compte.", "Bild zu 3D-Modell auf deinem PC, ohne Internet und Konten.", "自分のPCで画像から3Dモデルへ。ネットもアカウントも不要。", "在你自己的电脑上把图片变成 3D 模型，无需联网或账号。"],
["Modelos: TRELLIS.2 (Microsoft, MIT) y Pixal3D (Tencent ARC). Motor: ComfyUI (GPL v3). Visor: model-viewer (Google, Apache 2.0). Forja 3D: GNU GPL v3.", "Models: TRELLIS.2 (Microsoft, MIT) and Pixal3D (Tencent ARC). Engine: ComfyUI (GPL v3). Viewer: model-viewer (Google, Apache 2.0). Forja 3D: GNU GPL v3.", "Modelos: TRELLIS.2 (Microsoft, MIT) e Pixal3D (Tencent ARC). Motor: ComfyUI (GPL v3). Visor: model-viewer (Google, Apache 2.0). Forja 3D: GNU GPL v3.", "Modèles : TRELLIS.2 (Microsoft, MIT) et Pixal3D (Tencent ARC). Moteur : ComfyUI (GPL v3). Visionneuse : model-viewer (Google, Apache 2.0). Forja 3D : GNU GPL v3.", "Modelle: TRELLIS.2 (Microsoft, MIT) und Pixal3D (Tencent ARC). Engine: ComfyUI (GPL v3). Viewer: model-viewer (Google, Apache 2.0). Forja 3D: GNU GPL v3.", "モデル：TRELLIS.2（Microsoft、MIT）、Pixal3D（Tencent ARC）。エンジン：ComfyUI（GPL v3）。ビューアー：model-viewer（Google、Apache 2.0）。Forja 3D：GNU GPL v3。", "模型：TRELLIS.2（微软，MIT）和 Pixal3D（腾讯 ARC）。引擎：ComfyUI（GPL v3）。查看器：model-viewer（Google，Apache 2.0）。Forja 3D：GNU GPL v3。"],
["Interfaz inspirada en Blender; no es un producto de la Blender Foundation.", "Interface inspired by Blender; not a Blender Foundation product.", "Interface inspirada no Blender; não é um produto da Blender Foundation.", "Interface inspirée de Blender ; ce n'est pas un produit de la Blender Foundation.", "Oberfläche von Blender inspiriert; kein Produkt der Blender Foundation.", "Blender に着想を得た UI です。Blender Foundation の製品ではありません。", "界面受 Blender 启发；并非 Blender 基金会的产品。"],
// --- recomendaciones (app y servidor) ---
["Sin tarjeta gráfica: irá en el procesador, puede tardar horas por modelo.", "No graphics card: it will run on the CPU and may take hours per model.", "Sem placa de vídeo: roda no processador e pode levar horas por modelo.", "Pas de carte graphique : tout passe par le processeur, des heures par modèle.", "Keine Grafikkarte: läuft auf der CPU, kann Stunden pro Modell dauern.", "グラフィックカードなし：CPUで動作し、1モデルに数時間かかることがあります。", "无显卡：将用处理器运行，每个模型可能需要数小时。"],
["Sin tarjeta gráfica: todo irá en el procesador y cada modelo puede tardar horas.", "No graphics card: everything runs on the CPU and each model may take hours.", "Sem placa de vídeo: tudo roda no processador e cada modelo pode levar horas.", "Pas de carte graphique : tout passe par le processeur, chaque modèle peut prendre des heures.", "Keine Grafikkarte: alles läuft auf der CPU, jedes Modell kann Stunden dauern.", "グラフィックカードなし：すべてCPUで動作し、各モデルに数時間かかることがあります。", "无显卡：全部由处理器运行，每个模型可能需要数小时。"],
["Con {0} GB de VRAM solo se permite la calidad Rápida.", "With {0} GB of VRAM only Fast quality is allowed.", "Com {0} GB de VRAM só a qualidade Rápida é permitida.", "Avec {0} Go de VRAM, seule la qualité Rapide est permise.", "Mit {0} GB VRAM ist nur die Qualität Schnell erlaubt.", "VRAM {0} GB では「高速」品質のみ使えます。", "{0} GB 显存只能使用“快速”质量。"],
["Con menos de 10 GB de VRAM solo se permite la calidad Rápida.", "With less than 10 GB of VRAM only Fast quality is allowed.", "Com menos de 10 GB de VRAM só a qualidade Rápida é permitida.", "Avec moins de 10 Go de VRAM, seule la qualité Rapide est permise.", "Mit weniger als 10 GB VRAM ist nur Schnell erlaubt.", "VRAM 10 GB 未満では「高速」品質のみ使えます。", "显存低于 10 GB 时只能使用“快速”质量。"],
["Con {0} GB: Equilibrada va bien; Máxima puede quedarse sin memoria.", "With {0} GB: Balanced works well; Maximum may run out of memory.", "Com {0} GB: Equilibrada vai bem; Máxima pode ficar sem memória.", "Avec {0} Go : Équilibrée va bien ; Maximale peut manquer de mémoire.", "Mit {0} GB: Ausgewogen läuft gut; Maximal kann den Speicher sprengen.", "{0} GB：「バランス」は快適、「最高」はメモリ不足の恐れあり。", "{0} GB：“均衡”运行良好；“最高”可能显存不足。"],
["Máxima puede quedarse sin memoria de video con {0} GB; prueba primero Equilibrada.", "Maximum may run out of video memory with {0} GB; try Balanced first.", "Máxima pode ficar sem memória de vídeo com {0} GB; teste primeiro Equilibrada.", "Maximale peut manquer de mémoire vidéo avec {0} Go ; essaie d'abord Équilibrée.", "Maximal kann mit {0} GB zu wenig Grafikspeicher haben; zuerst Ausgewogen testen.", "{0} GB では「最高」はVRAM不足の恐れ。まず「バランス」を試してください。", "{0} GB 下“最高”可能显存不足；请先试“均衡”。"],
["Con {0} GB puedes usar Máxima.", "With {0} GB you can use Maximum.", "Com {0} GB você pode usar Máxima.", "Avec {0} Go tu peux utiliser Maximale.", "Mit {0} GB kannst du Maximal nutzen.", "{0} GB なら「最高」を使えます。", "{0} GB 可以使用“最高”。"],
["AMD usa ROCm en Windows (mejor en RX 7000/9000). Más nuevo y menos probado que NVIDIA.", "AMD uses ROCm on Windows (best on RX 7000/9000). Newer and less tested than NVIDIA.", "AMD usa ROCm no Windows (melhor nas RX 7000/9000). Mais novo e menos testado que NVIDIA.", "AMD utilise ROCm sous Windows (mieux sur RX 7000/9000). Plus récent et moins testé que NVIDIA.", "AMD nutzt ROCm unter Windows (am besten RX 7000/9000). Neuer und weniger getestet als NVIDIA.", "AMD は Windows で ROCm を使用（RX 7000/9000 推奨）。NVIDIA より新しく検証が少なめ。", "AMD 在 Windows 上使用 ROCm（RX 7000/9000 最佳）。比 NVIDIA 更新、测试更少。"],
["AMD funciona con ROCm en Windows (mejor en RX 7000/9000). Es más nuevo que NVIDIA y puede fallar.", "AMD works with ROCm on Windows (best on RX 7000/9000). It's newer than NVIDIA and may fail.", "AMD funciona com ROCm no Windows (melhor nas RX 7000/9000). É mais novo que NVIDIA e pode falhar.", "AMD fonctionne avec ROCm sous Windows (mieux sur RX 7000/9000). Plus récent que NVIDIA, peut échouer.", "AMD läuft mit ROCm unter Windows (am besten RX 7000/9000). Neuer als NVIDIA, kann fehlschlagen.", "AMD は Windows の ROCm で動作（RX 7000/9000 推奨）。NVIDIA より新しく失敗することがあります。", "AMD 在 Windows 上通过 ROCm 运行（RX 7000/9000 最佳）。比 NVIDIA 新，可能失败。"],
["Intel Arc usa XPU: experimental.", "Intel Arc uses XPU: experimental.", "Intel Arc usa XPU: experimental.", "Intel Arc utilise XPU : expérimental.", "Intel Arc nutzt XPU: experimentell.", "Intel Arc は XPU を使用：実験的。", "Intel Arc 使用 XPU：实验性。"],
["Intel Arc funciona con XPU. Es experimental: si falla, avísame con el registro del motor.", "Intel Arc works with XPU. It's experimental: if it fails, send the engine log.", "Intel Arc funciona com XPU. É experimental: se falhar, envie o log do motor.", "Intel Arc fonctionne avec XPU. Expérimental : en cas d'échec, envoie le journal du moteur.", "Intel Arc läuft mit XPU. Experimentell: bei Fehlern das Engine-Protokoll schicken.", "Intel Arc は XPU で動作。実験的なので、失敗したらエンジンのログを送ってください。", "Intel Arc 通过 XPU 运行。属实验性：失败时请发送引擎日志。"],
["GTX 10: usa el paquete antiguo de CUDA 12.6 y será lento.", "GTX 10: uses the old CUDA 12.6 package and will be slow.", "GTX 10: usa o pacote antigo CUDA 12.6 e será lento.", "GTX 10 : utilise l'ancien paquet CUDA 12.6, ce sera lent.", "GTX 10: nutzt das alte CUDA-12.6-Paket und ist langsam.", "GTX 10：旧 CUDA 12.6 パッケージを使うため遅くなります。", "GTX 10：使用旧版 CUDA 12.6 软件包，速度较慢。"],
["Las GTX 10 usan el paquete antiguo (CUDA 12.6) y no tienen núcleos para int8: irá lento.", "GTX 10 cards use the old package (CUDA 12.6) and lack int8 cores: it will be slow.", "As GTX 10 usam o pacote antigo (CUDA 12.6) e não têm núcleos int8: será lento.", "Les GTX 10 utilisent l'ancien paquet (CUDA 12.6) sans cœurs int8 : ce sera lent.", "GTX-10-Karten nutzen das alte Paket (CUDA 12.6) ohne int8-Kerne: langsam.", "GTX 10 は旧パッケージ（CUDA 12.6）で int8 コアがないため遅くなります。", "GTX 10 使用旧软件包（CUDA 12.6），没有 int8 核心：速度较慢。"],
["Con {0} GB de RAM el motor no guardará caché (más lento al repetir, pero estable).", "With {0} GB of RAM the engine won't cache (slower on repeats, but stable).", "Com {0} GB de RAM o motor não fará cache (mais lento ao repetir, mas estável).", "Avec {0} Go de RAM, pas de cache (plus lent à la répétition, mais stable).", "Mit {0} GB RAM kein Cache (langsamer bei Wiederholung, aber stabil).", "RAM {0} GB ではキャッシュしません（繰り返しは遅いが安定）。", "{0} GB 内存时引擎不缓存（重复时较慢，但稳定）。"],
["Con {0} GB de RAM el motor no guarda nada en caché: más lento al repetir, pero no se queda sin memoria.", "With {0} GB of RAM the engine caches nothing: slower on repeats, but it won't run out of memory.", "Com {0} GB de RAM o motor não guarda cache: mais lento ao repetir, mas não fica sem memória.", "Avec {0} Go de RAM, rien en cache : plus lent à la répétition, mais sans manque de mémoire.", "Mit {0} GB RAM kein Cache: langsamer bei Wiederholung, aber kein Speichermangel.", "RAM {0} GB ではキャッシュしません。繰り返しは遅いがメモリ不足になりません。", "{0} GB 内存时不缓存：重复时较慢，但不会内存不足。"],
["Con {0} núcleos el remallado, las UV y el horneado tardarán más.", "With {0} cores, remeshing, UVs and baking will take longer.", "Com {0} núcleos o remesh, as UV e o bake vão demorar mais.", "Avec {0} cœurs, le remaillage, les UV et la cuisson seront plus longs.", "Mit {0} Kernen dauern Remesh, UVs und Backen länger.", "{0} コアではリメッシュ、UV、ベイクに時間がかかります。", "{0} 核时重拓扑、UV 和烘焙会更慢。"],
["El procesador ({0}) solo influye en el remallado, las UV y el horneado: Intel y AMD van igual con los mismos núcleos.", "The processor ({0}) only affects remeshing, UVs and baking: Intel and AMD perform the same with equal cores.", "O processador ({0}) só influi no remesh, nas UV e no bake: Intel e AMD rendem igual com os mesmos núcleos.", "Le processeur ({0}) n'influe que sur le remaillage, les UV et la cuisson : Intel et AMD se valent à cœurs égaux.", "Der Prozessor ({0}) betrifft nur Remesh, UVs und Backen: Intel und AMD sind bei gleicher Kernzahl gleich schnell.", "プロセッサー（{0}）が影響するのはリメッシュ・UV・ベイクだけ。同じコア数なら Intel も AMD も同等です。", "处理器（{0}）只影响重拓扑、UV 和烘焙：核心数相同时 Intel 与 AMD 表现一样。"],
["El motor instalado es para {0}. Vuelve a ejecutar INSTALAR.bat y elige tu tarjeta.", "The installed engine is for {0}. Run INSTALAR.bat again and pick your card.", "O motor instalado é para {0}. Execute INSTALAR.bat de novo e escolha sua placa.", "Le moteur installé est pour {0}. Relance INSTALAR.bat et choisis ta carte.", "Die installierte Engine ist für {0}. INSTALAR.bat erneut starten und Karte wählen.", "インストール済みのエンジンは {0} 用です。INSTALAR.bat を再実行してカードを選んでください。", "已安装的引擎适用于 {0}。请重新运行 INSTALAR.bat 并选择你的显卡。"],
// --- mensajes del servidor ---
["Tu ComfyUI es antiguo: ejecuta ACTUALIZAR_MOTOR.bat", "Your ComfyUI is old: run ACTUALIZAR_MOTOR.bat", "Seu ComfyUI é antigo: execute ACTUALIZAR_MOTOR.bat", "Ton ComfyUI est ancien : lance ACTUALIZAR_MOTOR.bat", "Dein ComfyUI ist veraltet: ACTUALIZAR_MOTOR.bat ausführen", "ComfyUI が古いです：ACTUALIZAR_MOTOR.bat を実行", "你的 ComfyUI 太旧：请运行 ACTUALIZAR_MOTOR.bat"],
["No encuentro el motor. Ejecuta INSTALAR.bat primero.", "Engine not found. Run INSTALAR.bat first.", "Motor não encontrado. Execute INSTALAR.bat primeiro.", "Moteur introuvable. Lance d'abord INSTALAR.bat.", "Engine nicht gefunden. Zuerst INSTALAR.bat ausführen.", "エンジンが見つかりません。先に INSTALAR.bat を実行してください。", "找不到引擎。请先运行 INSTALAR.bat。"],
["No pude arrancar el motor: {0}", "Couldn't start the engine: {0}", "Não consegui iniciar o motor: {0}", "Impossible de démarrer le moteur : {0}", "Engine konnte nicht starten: {0}", "エンジンを起動できません：{0}", "无法启动引擎：{0}"],
["El motor se cerró. Revisa datos\\motor.log", "The engine closed. Check datos\\motor.log", "O motor fechou. Veja datos\\motor.log", "Le moteur s'est fermé. Vois datos\\motor.log", "Die Engine wurde beendet. Siehe datos\\motor.log", "エンジンが終了しました。datos\\motor.log を確認", "引擎已关闭。请查看 datos\\motor.log"],
["El motor tardó demasiado en arrancar. Revisa datos\\motor.log", "The engine took too long to start. Check datos\\motor.log", "O motor demorou demais para iniciar. Veja datos\\motor.log", "Le moteur a mis trop de temps à démarrer. Vois datos\\motor.log", "Die Engine startete zu langsam. Siehe datos\\motor.log", "エンジンの起動に時間がかかりすぎました。datos\\motor.log を確認", "引擎启动太慢。请查看 datos\\motor.log"],
["El motor se detuvo. Revisa datos\\motor.log y vuelve a abrir la app.", "The engine stopped. Check datos\\motor.log and reopen the app.", "O motor parou. Veja datos\\motor.log e reabra o app.", "Le moteur s'est arrêté. Vois datos\\motor.log et rouvre l'application.", "Die Engine stoppte. Siehe datos\\motor.log und App neu öffnen.", "エンジンが停止しました。datos\\motor.log を確認しアプリを開き直してください。", "引擎已停止。请查看 datos\\motor.log 并重新打开应用。"],
["El motor aún no está listo.", "The engine isn't ready yet.", "O motor ainda não está pronto.", "Le moteur n'est pas encore prêt.", "Die Engine ist noch nicht bereit.", "エンジンはまだ準備中です。", "引擎尚未就绪。"],
["Ya hay un modelo generándose.", "A model is already being generated.", "Já há um modelo sendo gerado.", "Un modèle est déjà en cours.", "Es wird bereits ein Modell erzeugt.", "すでにモデルを生成中です。", "已有模型正在生成。"],
["Faltan modelos; empecé a descargarlos. Vuelve a pulsar Generar cuando terminen.", "Models are missing; download started. Press Generate again when they finish.", "Faltam modelos; comecei a baixá-los. Clique em Gerar de novo quando terminarem.", "Modèles manquants ; téléchargement lancé. Rappuie sur Générer à la fin.", "Modelle fehlen; Download gestartet. Danach erneut Erzeugen drücken.", "モデルが足りません。ダウンロードを開始しました。終わったらもう一度「生成」を押してください。", "缺少模型，已开始下载。下载完成后请再次点击“生成”。"],
["Falta la imagen frontal.", "The front image is missing.", "Falta a imagem frontal.", "Il manque l'image de face.", "Das Frontbild fehlt.", "正面画像がありません。", "缺少正面图片。"],
["Sube al menos 2 vistas (frente + otra).", "Upload at least 2 views (front + another).", "Envie pelo menos 2 vistas (frente + outra).", "Ajoute au moins 2 vues (face + une autre).", "Mindestens 2 Ansichten hochladen (vorne + eine weitere).", "少なくとも2ビュー（正面＋もう1枚）をアップロード。", "至少上传 2 个视图（正面 + 另一个）。"],
["En modo varias vistas sube al menos 2 imágenes (frente + otra).", "In multi-view mode upload at least 2 images (front + another).", "No modo várias vistas envie pelo menos 2 imagens (frente + outra).", "En mode plusieurs vues, ajoute au moins 2 images (face + une autre).", "Im Mehrfachansicht-Modus mindestens 2 Bilder hochladen (vorne + eines).", "複数ビューモードでは2枚以上（正面＋もう1枚）が必要です。", "多视图模式至少上传 2 张图片（正面 + 另一张）。"],
["El motor rechazó el flujo:", "The engine rejected the workflow:", "O motor rejeitou o fluxo:", "Le moteur a refusé le flux :", "Die Engine hat den Workflow abgelehnt:", "エンジンがワークフローを拒否しました：", "引擎拒绝了工作流："],
["El motor terminó pero no encontré el GLB.", "The engine finished but the GLB wasn't found.", "O motor terminou, mas não achei o GLB.", "Le moteur a fini mais le GLB est introuvable.", "Engine fertig, aber GLB nicht gefunden.", "エンジンは完了しましたが GLB が見つかりません。", "引擎已完成，但找不到 GLB。"],
["Sin memoria de video: baja la calidad o cierra otros programas que usen la GPU.", "Out of video memory: lower the quality or close other programs using the GPU.", "Sem memória de vídeo: baixe a qualidade ou feche programas que usem a GPU.", "Plus de mémoire vidéo : baisse la qualité ou ferme les programmes qui utilisent le GPU.", "Kein Grafikspeicher: Qualität senken oder GPU-Programme schließen.", "VRAM 不足：品質を下げるか GPU を使う他のアプリを閉じてください。", "显存不足：请降低质量或关闭其他使用 GPU 的程序。"],
["Espera a que termine el trabajo actual.", "Wait for the current job to finish.", "Espere o trabalho atual terminar.", "Attends la fin du travail en cours.", "Warte, bis der aktuelle Auftrag fertig ist.", "現在の処理が終わるまでお待ちください。", "请等待当前任务完成。"],
["No encuentro Blender. Indica su ruta en Editar › Preferencias.", "Blender not found. Set its path in Edit › Preferences.", "Blender não encontrado. Indique o caminho em Editar › Preferências.", "Blender introuvable. Indique son chemin dans Édition › Préférences.", "Blender nicht gefunden. Pfad in Bearbeiten › Einstellungen angeben.", "Blender が見つかりません。編集 › プリファレンスでパスを指定してください。", "找不到 Blender。请在 编辑 › 偏好设置 中指定路径。"],
["No existe ese modelo.", "That model doesn't exist.", "Esse modelo não existe.", "Ce modèle n'existe pas.", "Dieses Modell existiert nicht.", "そのモデルは存在しません。", "该模型不存在。"],
["No pude abrir Blender: {0}", "Couldn't open Blender: {0}", "Não consegui abrir o Blender: {0}", "Impossible d'ouvrir Blender : {0}", "Blender konnte nicht geöffnet werden: {0}", "Blender を開けません：{0}", "无法打开 Blender：{0}"],
["Blender falló. Revisa datos\\blender.log", "Blender failed. Check datos\\blender.log", "O Blender falhou. Veja datos\\blender.log", "Blender a échoué. Vois datos\\blender.log", "Blender ist fehlgeschlagen. Siehe datos\\blender.log", "Blender が失敗しました。datos\\blender.log を確認", "Blender 失败。请查看 datos\\blender.log"],
["Sin conexión con la app: {0}", "No connection to the app: {0}", "Sem conexão com o app: {0}", "Pas de connexion à l'application : {0}", "Keine Verbindung zur App: {0}", "アプリに接続できません：{0}", "无法连接应用：{0}"],
// --- descargas ---
["Faltan {0} modelo(s) para este modo.", "{0} model(s) missing for this mode.", "Faltam {0} modelo(s) para este modo.", "{0} modèle(s) manquant(s) pour ce mode.", "{0} Modell(e) fehlen für diesen Modus.", "このモードに必要なモデルが {0} 個足りません。", "此模式缺少 {0} 个模型。"],
["Descargar ahora", "Download now", "Baixar agora", "Télécharger maintenant", "Jetzt herunterladen", "今すぐダウンロード", "立即下载"],
["en cola", "queued", "na fila", "en attente", "in Warteschlange", "待機中", "排队中"],
["bajando {0} / {1} MB", "downloading {0} / {1} MB", "baixando {0} / {1} MB", "téléchargement {0} / {1} Mo", "lädt {0} / {1} MB", "ダウンロード中 {0} / {1} MB", "下载中 {0} / {1} MB"],
["reintentando ({0}) {1} / {2} MB", "retrying ({0}) {1} / {2} MB", "tentando de novo ({0}) {1} / {2} MB", "nouvel essai ({0}) {1} / {2} Mo", "neuer Versuch ({0}) {1} / {2} MB", "再試行中（{0}）{1} / {2} MB", "重试中（{0}）{1} / {2} MB"],
["reintentando ({0})", "retrying ({0})", "tentando de novo ({0})", "nouvel essai ({0})", "neuer Versuch ({0})", "再試行中（{0}）", "重试中（{0}）"],
["error", "error", "erro", "erreur", "Fehler", "エラー", "错误"],
// --- progreso ---
["Terminado", "Finished", "Concluído", "Terminé", "Fertig", "完了", "完成"],
["Error", "Error", "Erro", "Erreur", "Fehler", "エラー", "错误"],
["Cancelado", "Cancelled", "Cancelado", "Annulé", "Abgebrochen", "キャンセル済み", "已取消"],
["Tiempo: {0}", "Time: {0}", "Tempo: {0}", "Temps : {0}", "Zeit: {0}", "時間：{0}", "时间：{0}"],
["{0} ({1}/{2})", "{0} ({1}/{2})", "{0} ({1}/{2})", "{0} ({1}/{2})", "{0} ({1}/{2})", "{0}（{1}/{2}）", "{0}（{1}/{2}）"],
["En cola", "Queued", "Na fila", "En attente", "In Warteschlange", "待機中", "排队中"],
["Cargando imagen", "Loading image", "Carregando imagem", "Chargement de l'image", "Bild wird geladen", "画像を読み込み中", "正在加载图片"],
["Quitando fondo", "Removing background", "Removendo fundo", "Suppression du fond", "Hintergrund wird entfernt", "背景を除去中", "正在去除背景"],
["Leyendo transparencia", "Reading transparency", "Lendo transparência", "Lecture de la transparence", "Transparenz wird gelesen", "透過を読み込み中", "正在读取透明度"],
["Encuadrando", "Framing", "Enquadrando", "Cadrage", "Zuschneiden", "フレーミング中", "正在取景"],
["Calculando cámara (MoGe)", "Estimating camera (MoGe)", "Calculando câmera (MoGe)", "Calcul de la caméra (MoGe)", "Kamera wird berechnet (MoGe)", "カメラを推定中（MoGe）", "正在估算相机（MoGe）"],
["Leyendo la imagen (DINOv3)", "Reading the image (DINOv3)", "Lendo a imagem (DINOv3)", "Lecture de l'image (DINOv3)", "Bild wird gelesen (DINOv3)", "画像を解析中（DINOv3）", "正在读取图片（DINOv3）"],
["Cargando modelo 3D", "Loading 3D model", "Carregando modelo 3D", "Chargement du modèle 3D", "3D-Modell wird geladen", "3Dモデルを読み込み中", "正在加载 3D 模型"],
["Forma base", "Base shape", "Forma base", "Forme de base", "Grundform", "基本形状", "基础形状"],
["Estructura de vóxeles", "Voxel structure", "Estrutura de voxels", "Structure de voxels", "Voxelstruktur", "ボクセル構造", "体素结构"],
["Preparando forma", "Preparing shape", "Preparando forma", "Préparation de la forme", "Form wird vorbereitet", "形状を準備中", "正在准备形状"],
["Forma detallada", "Detailed shape", "Forma detalhada", "Forme détaillée", "Detaillierte Form", "詳細な形状", "细化形状"],
["Subiendo resolución", "Increasing resolution", "Aumentando resolução", "Augmentation de la résolution", "Auflösung wird erhöht", "解像度を上げています", "正在提高分辨率"],
["Forma en alta resolución", "High-resolution shape", "Forma em alta resolução", "Forme haute résolution", "Hochaufgelöste Form", "高解像度の形状", "高分辨率形状"],
["Decodificando malla", "Decoding mesh", "Decodificando malha", "Décodage du maillage", "Mesh wird dekodiert", "メッシュをデコード中", "正在解码网格"],
["Preparando textura", "Preparing texture", "Preparando textura", "Préparation de la texture", "Textur wird vorbereitet", "テクスチャを準備中", "正在准备纹理"],
["Generando textura", "Generating texture", "Gerando textura", "Génération de la texture", "Textur wird erzeugt", "テクスチャを生成中", "正在生成纹理"],
["Decodificando colores", "Decoding colors", "Decodificando cores", "Décodage des couleurs", "Farben werden dekodiert", "色をデコード中", "正在解码颜色"],
["Remallado limpio", "Clean remesh", "Remesh limpo", "Remaillage propre", "Sauberes Remesh", "クリーンなリメッシュ", "干净重拓扑"],
["Reduciendo polígonos", "Reducing polygons", "Reduzindo polígonos", "Réduction des polygones", "Polygone werden reduziert", "ポリゴンを削減中", "正在减面"],
["Suavizando normales", "Smoothing normals", "Suavizando normais", "Lissage des normales", "Normalen werden geglättet", "法線をスムーズ化中", "正在平滑法线"],
["Desplegando UV", "Unwrapping UVs", "Desdobrando UV", "Dépliage des UV", "UVs werden abgewickelt", "UV展開中", "正在展开 UV"],
["Horneando color y PBR", "Baking color and PBR", "Assando cor e PBR", "Cuisson couleur et PBR", "Farbe und PBR werden gebacken", "カラーと PBR をベイク中", "正在烘焙颜色和 PBR"],
["Horneando mapa de normales", "Baking normal map", "Assando mapa de normais", "Cuisson de la normal map", "Normal Map wird gebacken", "ノーマルマップをベイク中", "正在烘焙法线贴图"],
["Horneando oclusión ambiental", "Baking ambient occlusion", "Assando oclusão de ambiente", "Cuisson de l'occlusion ambiante", "Umgebungsverdeckung wird gebacken", "アンビエントオクルージョンをベイク中", "正在烘焙环境光遮蔽"],
["Aplicando texturas", "Applying textures", "Aplicando texturas", "Application des textures", "Texturen werden angewendet", "テクスチャを適用中", "正在应用纹理"],
["Guardando GLB", "Saving GLB", "Salvando GLB", "Enregistrement du GLB", "GLB wird gespeichert", "GLB を保存中", "正在保存 GLB"],
["Guardando silueta", "Saving silhouette", "Salvando silhueta", "Enregistrement de la silhouette", "Silhouette wird gespeichert", "シルエットを保存中", "正在保存轮廓"],
["Igualando colores", "Matching colors", "Igualando cores", "Alignement des couleurs", "Farben werden angeglichen", "色を補正中", "正在匹配颜色"],
["en cola", "queued", "na fila", "en attente", "in Warteschlange", "待機中", "排队中"],
["iniciando", "starting", "iniciando", "démarrage", "startet", "起動中", "启动中"],
["Abriendo el modelo en Blender", "Opening the model in Blender", "Abrindo o modelo no Blender", "Ouverture du modèle dans Blender", "Modell wird in Blender geöffnet", "Blender でモデルを開いています", "正在用 Blender 打开模型"],
["Remallando a cuadriláteros (QuadriFlow)", "Remeshing to quads (QuadriFlow)", "Remesh para quads (QuadriFlow)", "Remaillage en quads (QuadriFlow)", "Remesh zu Vierecken (QuadriFlow)", "四角形にリメッシュ中（QuadriFlow）", "正在重拓扑为四边面（QuadriFlow）"],
["QuadriFlow no pudo; uso diezmado + unir triángulos", "QuadriFlow failed; using decimate + join triangles", "QuadriFlow falhou; uso dizimação + unir triângulos", "QuadriFlow a échoué ; décimation + jonction de triangles", "QuadriFlow fehlgeschlagen; Dezimieren + Dreiecke verbinden", "QuadriFlow 失敗。削減＋三角形結合を使用", "QuadriFlow 失败；改用减面 + 合并三角面"],
["Reduciendo triángulos", "Reducing triangles", "Reduzindo triângulos", "Réduction des triangles", "Dreiecke werden reduziert", "三角形を削減中", "正在减少三角面"],
["Horneando color ({0})", "Baking color ({0})", "Assando cor ({0})", "Cuisson de la couleur ({0})", "Farbe wird gebacken ({0})", "カラーをベイク中（{0}）", "正在烘焙颜色（{0}）"],
["Horneando normales ({0})", "Baking normals ({0})", "Assando normais ({0})", "Cuisson des normales ({0})", "Normalen werden gebacken ({0})", "法線をベイク中（{0}）", "正在烘焙法线（{0}）"],
["Exportando versión reducida", "Exporting reduced version", "Exportando versão reduzida", "Export de la version réduite", "Reduzierte Version wird exportiert", "軽量版をエクスポート中", "正在导出精简版"],
["Guardando .blend", "Saving .blend", "Salvando .blend", "Enregistrement du .blend", ".blend wird gespeichert", ".blend を保存中", "正在保存 .blend"],
["Listo", "Done", "Pronto", "Terminé", "Fertig", "完了", "完成"],
// --- completar vistas (Qwen / espejo) ---
["Completar", "Complete", "Completar", "Compléter", "Ergänzen", "補完", "补全"],
["No", "No", "Não", "Non", "Nein", "なし", "否"],
["Espejo", "Mirror", "Espelho", "Miroir", "Spiegel", "ミラー", "镜像"],
["IA", "AI", "IA", "IA", "KI", "AI", "AI"],
["Atrás = frente volteado", "Back = flipped front", "Trás = frente espelhada", "Arrière = face retournée", "Hinten = gespiegelte Vorderseite", "背面＝正面を反転", "背面 = 正面翻转"],
["Qwen-Image-Edit dibuja las vistas que faltan", "Qwen-Image-Edit draws the missing views", "Qwen-Image-Edit desenha as vistas que faltam", "Qwen-Image-Edit dessine les vues manquantes", "Qwen-Image-Edit zeichnet die fehlenden Ansichten", "Qwen-Image-Edit が足りないビューを描きます", "Qwen-Image-Edit 绘制缺少的视图"],
["También los lados (izquierda y derecha)", "Also the sides (left and right)", "Também os lados (esquerda e direita)", "Aussi les côtés (gauche et droite)", "Auch die Seiten (links und rechts)", "側面も（左右）", "也生成侧面（左和右）"],
["Invertir lados (si salen cambiados)", "Swap sides (if they come out reversed)", "Inverter lados (se saírem trocados)", "Inverser les côtés (s'ils sont échangés)", "Seiten tauschen (falls vertauscht)", "左右を入れ替える（逆になった場合）", "交换左右（若左右颠倒）"],
["La vista de atrás será tu imagen frontal volteada. Ideal para árboles, rocas y objetos casi simétricos.", "The back view will be your front image flipped. Ideal for trees, rocks and nearly symmetric objects.", "A vista de trás será sua imagem frontal espelhada. Ideal para árvores, rochas e objetos quase simétricos.", "La vue arrière sera ton image de face retournée. Idéal pour arbres, rochers et objets presque symétriques.", "Die Rückansicht ist dein gespiegeltes Frontbild. Ideal für Bäume, Felsen und fast symmetrische Objekte.", "背面ビューは正面画像を反転したものになります。木や岩、ほぼ対称な物に最適です。", "背面视图将是翻转后的正面图片。适合树木、岩石和近似对称的物体。"],
["Qwen-Image-Edit dibuja las vistas que faltan desde tu imagen frontal. La primera vez descarga unos 30 GB y necesita 32 GB de RAM.", "Qwen-Image-Edit draws the missing views from your front image. The first time it downloads about 30 GB and needs 32 GB of RAM.", "Qwen-Image-Edit desenha as vistas que faltam a partir da imagem frontal. Na primeira vez baixa uns 30 GB e precisa de 32 GB de RAM.", "Qwen-Image-Edit dessine les vues manquantes depuis ton image de face. La première fois il télécharge environ 30 Go et demande 32 Go de RAM.", "Qwen-Image-Edit zeichnet die fehlenden Ansichten aus deinem Frontbild. Beim ersten Mal lädt es etwa 30 GB und braucht 32 GB RAM.", "Qwen-Image-Edit が正面画像から足りないビューを描きます。初回は約30 GBをダウンロードし、32 GBのRAMが必要です。", "Qwen-Image-Edit 根据正面图片绘制缺少的视图。首次需下载约 30 GB，并需要 32 GB 内存。"],
["Faltan {0} modelo(s) de Qwen para crear vistas.", "{0} Qwen model(s) missing to create views.", "Faltam {0} modelo(s) do Qwen para criar vistas.", "{0} modèle(s) Qwen manquant(s) pour créer les vues.", "{0} Qwen-Modell(e) fehlen zum Erstellen von Ansichten.", "ビュー作成用の Qwen モデルが {0} 個足りません。", "缺少 {0} 个用于生成视图的 Qwen 模型。"],
["Vistas IA", "AI views", "Vistas IA", "Vues IA", "KI-Ansichten", "AIビュー", "AI 视图"],
["Cargando Qwen Image Edit", "Loading Qwen Image Edit", "Carregando Qwen Image Edit", "Chargement de Qwen Image Edit", "Qwen Image Edit wird geladen", "Qwen Image Edit を読み込み中", "正在加载 Qwen Image Edit"],
["Preparando la imagen", "Preparing the image", "Preparando a imagem", "Préparation de l'image", "Bild wird vorbereitet", "画像を準備中", "正在准备图片"],
["Dibujando la vista izquierda (Qwen)", "Drawing the left view (Qwen)", "Desenhando a vista esquerda (Qwen)", "Dessin de la vue gauche (Qwen)", "Linke Ansicht wird gezeichnet (Qwen)", "左ビューを描画中（Qwen）", "正在绘制左视图（Qwen）"],
["Dibujando la vista trasera (Qwen)", "Drawing the back view (Qwen)", "Desenhando a vista traseira (Qwen)", "Dessin de la vue arrière (Qwen)", "Rückansicht wird gezeichnet (Qwen)", "背面ビューを描画中（Qwen）", "正在绘制背面视图（Qwen）"],
["Dibujando la vista derecha (Qwen)", "Drawing the right view (Qwen)", "Desenhando a vista direita (Qwen)", "Dessin de la vue droite (Qwen)", "Rechte Ansicht wird gezeichnet (Qwen)", "右ビューを描画中（Qwen）", "正在绘制右视图（Qwen）"],
["Volteando el frente", "Flipping the front", "Espelhando a frente", "Retournement de la face", "Vorderseite wird gespiegelt", "正面を反転中", "正在翻转正面"],
["Crear vistas con IA (Qwen) usa modelos de unos 30 GB: con {0} GB de RAM puede ir muy lento o fallar.", "Creating views with AI (Qwen) uses about 30 GB of models: with {0} GB of RAM it may be very slow or fail.", "Criar vistas com IA (Qwen) usa modelos de uns 30 GB: com {0} GB de RAM pode ficar muito lento ou falhar.", "Créer des vues avec l'IA (Qwen) utilise environ 30 Go de modèles : avec {0} Go de RAM, cela peut être très lent ou échouer.", "Ansichten mit KI (Qwen) nutzen etwa 30 GB Modelle: mit {0} GB RAM kann es sehr langsam sein oder fehlschlagen.", "AIでのビュー作成（Qwen）は約30 GBのモデルを使います。RAM {0} GB では非常に遅いか失敗する可能性があります。", "用 AI（Qwen）生成视图需约 30 GB 模型：{0} GB 内存可能非常慢或失败。"],
["1 imagen + vistas IA", "1 image + AI views", "1 imagem + vistas IA", "1 image + vues IA", "1 Bild + KI-Ansichten", "画像1枚＋AIビュー", "1 张图片 + AI 视图"],
["1 imagen + espejo", "1 image + mirror", "1 imagem + espelho", "1 image + miroir", "1 Bild + Spiegel", "画像1枚＋ミラー", "1 张图片 + 镜像"],
// --- avisos al terminar ---
["Listo ✔", "Done ✔", "Pronto ✔", "Terminé ✔", "Fertig ✔", "完了 ✔", "完成 ✔"],
["{0} · colores igualados a la imagen", "{0} · colors matched to the image", "{0} · cores igualadas à imagem", "{0} · couleurs alignées sur l'image", "{0} · Farben an das Bild angeglichen", "{0}・色を画像に合わせました", "{0} · 颜色已匹配图片"],
["Reducido: {0} caras ({1} quads)", "Reduced: {0} faces ({1} quads)", "Reduzido: {0} faces ({1} quads)", "Réduit : {0} faces ({1} quads)", "Reduziert: {0} Flächen ({1} Vierecke)", "軽量版：{0} 面（四角形 {1}）", "精简版：{0} 面（{1} 四边面）"],
["Reducido: {0} caras (triángulos)", "Reduced: {0} faces (triangles)", "Reduzido: {0} faces (triângulos)", "Réduit : {0} faces (triangles)", "Reduziert: {0} Flächen (Dreiecke)", "軽量版：{0} 面（三角形）", "精简版：{0} 面（三角面）"],
["(no se pudo ajustar el color: {0})", "(couldn't adjust color: {0})", "(não foi possível ajustar a cor: {0})", "(impossible d'ajuster la couleur : {0})", "(Farbe konnte nicht angepasst werden: {0})", "（色を補正できませんでした：{0}）", "（无法调整颜色：{0}）"],
["⚠ {0}", "⚠ {0}", "⚠ {0}", "⚠ {0}", "⚠ {0}", "⚠ {0}", "⚠ {0}"],
];

// ---------- motor de traducción ----------
let IDIOMA = "es";
const MAPA = {}, PATRONES = {};
const norm = s => s.replace(/\s+/g, " ").trim();
function prepararIdioma(i) {
  const col = IDIOMAS.findIndex(x => x[0] === i);
  MAPA[i] = {}; PATRONES[i] = [];
  for (const f of FILAS) {
    const k = norm(f[0]), v = f[col] || f[1];
    if (/\{\d\}/.test(k)) {
      const re = "^" + k.replace(/[.*+?^$()|[\]\\]/g, "\\$&").replace(/\{(\d)\}/g, "([\\s\\S]+?)") + "$";
      PATRONES[i].push([new RegExp(re), v, (k.match(/\{\d\}/g) || []).map(x => +x[1])]);
    } else MAPA[i][k] = v;
  }
}
function traducir(s, prof = 0) {
  if (IDIOMA === "es" || s == null || prof > 4) return s;
  s = String(s);
  if (s.includes("\n")) return s.split("\n").map(l => traducir(l, prof + 1)).join("\n");
  const k = norm(s);
  if (!k) return s;
  const borde = r => s.match(/^\s*/)[0] + r + s.match(/\s*$/)[0];   // conserva los espacios de los lados
  if (MAPA[IDIOMA][k] !== undefined) return borde(MAPA[IDIOMA][k]);
  for (const [re, v, orden] of PATRONES[IDIOMA]) {
    const m = k.match(re);
    if (m) return borde(v.replace(/\{(\d)\}/g, (_, n) => traducir(m[orden.indexOf(+n) + 1], prof + 1)));
  }
  if (k.includes(", ")) {  // listas como "Frente, Izquierda"
    const partes = k.split(", ");
    if (partes.every(p => MAPA[IDIOMA][p] !== undefined)) return borde(partes.map(p => MAPA[IDIOMA][p]).join(", "));
  }
  return s;
}
function T(s, ...args) {
  let r = traducir(s);
  args.forEach((a, i) => r = r.split("{" + i + "}").join(a));
  return r;
}

// Traduce el documento y todo lo que la app escriba después
const ATRIBUTOS = ["title", "placeholder", "label"];
function traducirNodo(n) {
  if (n.nodeType === 3) {
    if (n.__trad === n.data) return;
    if (n.parentNode && /^(SCRIPT|STYLE)$/.test(n.parentNode.nodeName)) return;
    n.__orig = n.data;
    const t = traducir(n.data);
    n.__trad = t;
    if (t !== n.data) n.data = t;
  } else if (n.nodeType === 1) {
    for (const a of ATRIBUTOS) if (n.hasAttribute(a)) {
      const v = n.getAttribute(a), marca = "__t_" + a;
      if (n[marca] === v) continue;
      n["__o_" + a] = v;
      const t = traducir(v); n[marca] = t;
      if (t !== v) n.setAttribute(a, t);
    }
    for (const c of n.childNodes) traducirNodo(c);
  }
}
function restaurarYTraducir(n) {   // al cambiar de idioma: vuelve al español y traduce otra vez
  if (n.nodeType === 3) { if (n.__orig !== undefined && n.__trad === n.data) n.data = n.__orig; n.__trad = undefined; }
  else if (n.nodeType === 1) {
    for (const a of ATRIBUTOS) if (n["__o_" + a] !== undefined && n.getAttribute(a) === n["__t_" + a]) { n.setAttribute(a, n["__o_" + a]); n["__t_" + a] = undefined; }
    for (const c of n.childNodes) restaurarYTraducir(c);
  }
}
function ponerIdioma(i) {
  if (!IDIOMAS.some(x => x[0] === i)) i = "es";
  if (!MAPA[i]) prepararIdioma(i);
  restaurarYTraducir(document.body);
  IDIOMA = i;
  document.documentElement.lang = i;
  try { localStorage.setItem("forja3d_idioma", i); } catch (e) {}
  traducirNodo(document.body);
  document.querySelectorAll(".selIdioma").forEach(s => s.value = i);
}
new MutationObserver(ms => {
  if (IDIOMA === "es") return;
  for (const m of ms) {
    if (m.type === "childList") m.addedNodes.forEach(traducirNodo);
    else if (m.type === "characterData") traducirNodo(m.target);
    else if (m.type === "attributes") traducirNodo(m.target);
  }
}).observe(document.documentElement, {childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATRIBUTOS});

function idiomaInicial() {
  let i = null;
  try { i = localStorage.getItem("forja3d_idioma"); } catch (e) {}
  if (!i) i = (navigator.language || "es").slice(0, 2);
  return IDIOMAS.some(x => x[0] === i) ? i : "en";
}
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".selIdioma").forEach(s => {
    s.innerHTML = IDIOMAS.map(([c, n]) => `<option value="${c}">${n}</option>`).join("");
    s.onchange = () => ponerIdioma(s.value);
  });
  ponerIdioma(idiomaInicial());
});
