(function(){
  "use strict";

  // SONGS is defined in songs.js, loaded before this file

  function placeholderProjects(prefix, n){
    const arr = [];
    for(let i=1;i<=n;i++){
      arr.push({
        id: prefix+'-'+i,
        title: prefix.charAt(0).toUpperCase()+prefix.slice(1)+' Project '+String(i).padStart(2,'0'),
        pages: [null,null,null],
        desc: '프로젝트 설명이 곧 추가됩니다.'
      });
    }
    return arr;
  }

  function pageRange(prefix, count){
    const arr = [];
    for(let i=1;i<=count;i++) arr.push('assets/images/'+prefix+'_p'+String(i).padStart(2,'0')+'.jpg');
    return arr;
  }

  function projDesc(en, ko, programs){
    return { en: en, ko: ko, programs: programs };
  }

  const ARCHITECTURE_PROJECTS = [
    {
      title: "THE NEXT EARTH",
      field: "Space Architecture | The Moon",
      thumb: 'assets/images/arch_nextearth_thumb.jpg',
      intro: { en: "How can we inhabit the Moon?", ko: "달에서의 건축, 그 육하원칙은 무엇인가?" },
      pages: ['https://youtu.be/3YwSd8TGetM'].concat(pageRange('pf26_nextearth', 7)),
      desc: projDesc(
        "I drew a 20.2 km city line from maps of slope, sunlight, communication and ice at the lunar south pole. At its starting point, robots build the first settlement with regolith blocks.",
        "달 남극의 경사, 햇빛, 통신, 얼음 지도에서 20.2 km의 도시 선을 찾았습니다. 그 시작점에 로봇이 레골리스 블록으로 첫 정착지를 짓습니다.",
        [
          { cat: "Main Modeling", tools: "Rhino" },
          { cat: "Parametric Design", tools: "Grasshopper" },
          { cat: "Simulation", tools: "Kangaroo (in Grasshopper)" },
          { cat: "Rendering", tools: "V-Ray" },
          { cat: "AI Video", tools: "Deevid AI" },
          { cat: "Physical Prototyping", tools: "Arduino, Python" },
          { cat: "Documentation", tools: "AutoCAD" },
          { cat: "Graphic Design", tools: "Photoshop, Illustrator" },
          { cat: "Video Editing", tools: "Premiere Pro" },
        ]
      ),
    },
    {
      title: "24HILL",
      field: "Community Center | Apgujeong, Seoul, Korea",
      thumb: 'assets/images/pf26_24hill_thumb.jpg',
      intro: { en: "What if a community center were a hill, open 24 hours?", ko: "주민센터가 24시간 열린 언덕이라면?" },
      pages: pageRange('pf26_24hill', 7),
      desc: projDesc(
        "I lifted the blocked ground between a school and a shopping center into a roof hill that starts from the sidewalk. Below it are a community center and spaces open 24 hours.",
        "학교와 상가 사이의 막힌 땅을 들어 올려, 인도에서 바로 이어지는 지붕 언덕을 만들었습니다. 그 아래에 주민센터와 24시간 열린 공간을 두었습니다.",
        [
          { cat: "Main Modeling", tools: "Rhino" },
          { cat: "Documentation", tools: "AutoCAD" },
          { cat: "Rendering", tools: "Higgsfield" },
          { cat: "Graphic Design", tools: "Illustrator, InDesign" },
        ]
      ),
    },
    {
      title: "UN-COVERING",
      field: "Market Renovation | Tongin Market, Seoul, Korea",
      thumb: 'assets/images/arch_uncovering_thumb.jpg',
      intro: { en: "What does Tongin Market truly need?", ko: "통인시장에 진정 필요한 것은 무엇일까?" },
      pages: pageRange('pf26_uncovering', 6),
      desc: projDesc(
        "Two covers hide Tongin Market: a buried stream and a steel arcade. I replaced the arcade with timber, gave each shop a front yard, and opened the old stream in two places.",
        "통인시장은 복개된 옥류동천과 철골 아케이드, 두 겹으로 덮여 있습니다. 아케이드를 목구조로 바꾸고, 점포마다 앞마당을 만들고, 옛 물길을 두 곳에서 열었습니다.",
        [
          { cat: "Main Modeling", tools: "Rhino" },
          { cat: "Rendering", tools: "V-Ray" },
          { cat: "Documentation", tools: "AutoCAD" },
          { cat: "Graphic Design", tools: "Photoshop, Illustrator" },
        ]
      ),
    },
    {
      title: "THE BISTRO",
      field: "Cultural Complex | Seoripul, Seoul, Korea",
      thumb: 'assets/images/arch_bistro_thumb.jpg',
      intro: { en: "What are the fundamental roots of Seoripul?", ko: "서울 서리풀의 뿌리는 무엇일까?" },
      pages: pageRange('pf26_bistro', 5),
      desc: projDesc(
        "Seoripul, the old name of Seocho, means rice. I drew one line from a rice seed and folded it into a building, with a seed laboratory at one end and a dining hall at the other.",
        "서초동의 옛 이름 서리풀은 벼를 뜻합니다. 벼 씨앗에서 뽑은 한 줄을 띠로 접어, 한쪽은 종자연구소, 다른 쪽은 다이닝홀로 만들었습니다.",
        [
          { cat: "Main Modeling", tools: "Rhino" },
          { cat: "Rendering", tools: "Lumion" },
          { cat: "Documentation", tools: "AutoCAD" },
          { cat: "Graphic Design", tools: "Photoshop, Illustrator" },
        ]
      ),
    },
    {
      title: "TRIBUTARY 796",
      field: "Urban Regeneration | Paldal-gu, Suwon, Korea",
      thumb: 'assets/images/arch_reflow_thumb.jpg',
      intro: { en: "How do we reconnect the forgotten footsteps of Suwon?", ko: "수원의 잊힌 발걸음을 어떻게 이을 것인가?" },
      pages: pageRange('pf26_tributary', 6),
      desc: projDesc(
        "Visitors to Haenggung-dong stop at Jeongjo-ro. I added shops and a skywalk to an alley that was once a waterway, linking the neighborhood to the stream and the market.",
        "행궁동 방문객의 발걸음은 정조로에서 끊깁니다. 옛 배수로였던 796번길 골목에 상점과 공중보행로를 넣어 행궁동과 수원천, 지동시장을 이었습니다.",
        [
          { cat: "Main Modeling", tools: "Rhino" },
          { cat: "Rendering", tools: "V-Ray" },
          { cat: "Documentation", tools: "AutoCAD" },
          { cat: "Graphic Design", tools: "Photoshop, Illustrator" },
        ]
      ),
    },
    {
      title: "LUNAR ALGORITHMS",
      field: "Computational Design | The Moon",
      thumb: 'assets/images/pf26_lunar_thumb.jpg',
      intro: { en: "Where should the first house on the Moon go?", ko: "달의 첫 집은 어디에 놓아야 할까?" },
      pages: pageRange('pf26_lunar', 2),
      desc: projDesc(
        "I wrote an algorithm that finds sites and paths at the lunar south pole, then divided the domes and tunnels of the base into 1,337 blocks.",
        "달 남극에서 집 자리와 길을 찾는 알고리즘을 만들고, 기지의 돔과 터널을 1,337개의 블록으로 나눴습니다.",
        [
          { cat: "Main Modeling", tools: "Rhino" },
          { cat: "Parametric Design", tools: "Grasshopper" },
          { cat: "Simulation", tools: "Kangaroo (in Grasshopper)" },
        ]
      ),
    },
    {
      title: "ROBOTIC ASSEMBLY",
      field: "Robotic Fabrication | Desktop Prototype",
      thumb: 'assets/images/pf26_robot_thumb.jpg',
      intro: { en: "Can a robot stack the blocks of a lunar base?", ko: "로봇이 달 기지의 블록을 쌓을 수 있을까?" },
      pages: pageRange('pf26_robot', 2),
      desc: projDesc(
        "I built a six-motor robotic arm to test lunar block construction on a desk. It weighs a block, picks it up and stacks it.",
        "달 기지의 블록 시공을 책상 위에서 시험하려고 모터 여섯 개로 로봇팔을 만들었습니다. 블록의 무게를 재고, 집어서 쌓습니다.",
        [
          { cat: "Physical Prototyping", tools: "Arduino, Python" },
          { cat: "Parametric Design", tools: "Grasshopper" },
        ]
      ),
    },
    {
      title: "TRANSFORMING ARCHITECTURE",
      field: "Structural Research | Tensegrity",
      thumb: 'assets/images/arch_mars_thumb.jpg',
      intro: { en: "What if architecture could transform?", ko: "영화 '트랜스포머'를 본 후, 건축의 변화를 상상하다." },
      pages: pageRange('pf26_transform', 2),
      desc: projDesc(
        "Inspired by Galvatron in Transformers, I studied a tensegrity unit that drops as a tetrahedron and becomes a cube you can live in.",
        "영화 트랜스포머의 갈바트론에서 출발했습니다. 정사면체로 떨어져 정육면체 집으로 바뀌는 텐세그리티 구조를 연구했습니다.",
        [
          { cat: "Parametric Design", tools: "Grasshopper" },
          { cat: "Simulation", tools: "Kangaroo (in Grasshopper)" },
          { cat: "Structural Analysis", tools: "Karamba3D (in Grasshopper)" },
          { cat: "Physical Prototyping", tools: "3D Printing" },
        ]
      ),
    },
    {
      title: "NUCLEAR MEMORIAL",
      field: "Memorial Pavilion | Nagasaki, Japan",
      thumb: 'assets/images/arch_blooming_thumb.jpg',
      intro: { en: "How can we memorialize the tragedy of Nagasaki?", ko: "나가사키의 아픔을 어떻게 기억할 것인가?" },
      pages: pageRange('pf26_memorial', 2),
      desc: projDesc(
        "A memorial pavilion at ground zero in Nagasaki. Eight petals rise from the sunken ground and open to the sky.",
        "나가사키 원폭 폭심지에 놓은 추모 파빌리온입니다. 움푹 파인 바닥에서 여덟 장의 꽃잎이 피어나 하늘로 열립니다.",
        [
          { cat: "Main Modeling", tools: "Rhino" },
          { cat: "Parametric Design", tools: "Grasshopper, PanelingTools" },
          { cat: "Rendering", tools: "D5 Render" },
          { cat: "Graphic Design", tools: "Photoshop, Illustrator" },
        ]
      ),
    },
    {
      title: "EXHIBITION STAND",
      field: "Design & Build | Graduation Exhibition",
      thumb: 'assets/images/pf26_stand_thumb.jpg',
      intro: { en: "How do you build a stand from 76 pieces of timber?", ko: "각재 76개로 전시대를 어떻게 만들까?" },
      pages: pageRange('pf26_stand', 1),
      desc: projDesc(
        "The display tables and panel wall for our graduation exhibition. I planned the parts and the cutting, and two of us assembled it.",
        "졸업전시에 쓴 전시대와 패널 벽입니다. 부재와 재단을 직접 계획하고, 두 명이 함께 조립했습니다.",
        [
          { cat: "Main Modeling", tools: "Rhino" },
          { cat: "Documentation", tools: "AutoCAD" },
        ]
      ),
    },
    {
      title: 'HQ Skärholmen BIM Modeling',
      field: 'BIM Modeling | Stockholm, Sweden',
      thumb: 'assets/images/arch_skarholmen_thumb.jpg',
      intro: { en: 'Exploring modeling possibilities in Revit', ko: '레빗(Revit)을 활용한 모델링의 가능성은?' },
      pages: pageRange('arch_skarholmen', 11),
      desc: projDesc(
        'I modeled an office headquarters in Skärholmen, Stockholm entirely in Revit — from site analysis all the way through layout, plans, and sections.',
        '스톡홀름 셰르홀멘의 오피스 본사 건물을 대지 분석부터 배치도·평면도·단면도까지, 처음부터 끝까지 Revit으로 직접 모델링했습니다.',
        [
          { cat: 'BIM / Main Modeling', tools: 'Revit' },
          { cat: 'Documentation', tools: 'AutoCAD' },
          { cat: 'Rendering', tools: 'Enscape' },
        ]
      ),
    },
    {
      title: 'Grasshopper Forming Practice 1',
      field: 'Parametric Modeling | Dubai, UAE',
      thumb: 'assets/images/arch_gh1_thumb.jpg',
      intro: { en: 'Decoding the design logic of the Museum of the Future', ko: '두바이 미래 박물관의 디자인 논리는 무엇일까?' },
      pages: ['https://youtu.be/iuEYg4p_2B4'],
      desc: projDesc(
        "I rebuilt Killa Design's Museum of the Future in Dubai from scratch in Grasshopper, reverse-engineering its panelization logic and structural framing.",
        '두바이에 있는 킬라 디자인의 미래 박물관을 그래스호퍼로 처음부터 다시 만들어보면서, 패널 분할 논리와 구조 프레임을 직접 역설계했습니다.',
        [
          { cat: 'Main Modeling', tools: 'Rhino' },
          { cat: 'Parametric Design', tools: 'Grasshopper' },
          { cat: 'Video Editing', tools: 'Premiere Pro' },
        ]
      ),
    },
    {
      title: 'Grasshopper Forming Practice 2',
      field: 'Parametric Modeling | Valencia, Spain',
      thumb: 'assets/images/arch_gh2_thumb.jpg',
      intro: { en: 'Decoding the design logic of Oceanogràfic Valencia', ko: '발렌시아 오세아노그라픽의 디자인 논리는 무엇일까?' },
      pages: ['https://youtu.be/S5QQ1s_kPmA'],
      desc: projDesc(
        "I studied Félix Candela's Oceanogràfic in Valencia by rebuilding its shell surface and structural framing parametrically in Grasshopper.",
        '발렌시아에 있는 펠릭스 칸델라의 오세아노그라픽을 그래스호퍼로 파라메트릭하게 재구축하면서, 쉘 곡면과 구조 프레임의 논리를 연구했습니다.',
        [
          { cat: 'Main Modeling', tools: 'Rhino' },
          { cat: 'Parametric Design', tools: 'Grasshopper' },
          { cat: 'Video Editing', tools: 'Premiere Pro' },
        ]
      ),
    },
    {
      title: 'Grasshopper Kangaroo Structure Analysis',
      field: 'Structural Analysis & Simulation | National Museum of Korea, Seoul, Korea',
      thumb: 'assets/images/arch_kangaroo_thumb.jpg',
      intro: { en: 'What structural forces support the main open hall of the National Museum of Korea?', ko: '국립중앙박물관의 트러스 구조는 어떠한 방향과 힘을 가지는가?' },
      pages: pageRange('arch_kangaroo', 13),
      desc: projDesc(
        "I ran a structural analysis on the National Museum of Korea's steel truss hall with Kangaroo and Karamba3D, digging into the forces and geometry behind its long-span roof.",
        '국립중앙박물관의 강구조 트러스 홀을 Kangaroo와 Karamba3D로 분석하면서, 긴 스팬의 지붕을 지탱하는 힘과 형태를 살펴봤습니다.',
        [
          { cat: 'Main Modeling', tools: 'Rhino' },
          { cat: 'Parametric Design', tools: 'Grasshopper' },
          { cat: 'Simulation', tools: 'Kangaroo (in Grasshopper)' },
          { cat: 'Structural Analysis', tools: 'Karamba3D (in Grasshopper)' },
        ]
      ),
    },
  ];

  const FREELANCE_PROJECTS = [
    {
      title: 'Architecture Software Tutoring A',
      field: 'Software Tutoring | Architecture Design',
      thumb: 'assets/images/freelance01_thumb.jpg',
      intro: { en: 'Mastering the Essential Workflow for Architectural Design', ko: '건축 디자인의 뼈대를 세우는 필수 프로그램 워크플로우' },
      pages: pageRange('freelance01', 1),
      desc: projDesc(
        "Seven lessons for an interior design student. We went from drawing plans to 3D modeling, rendering and a final panel.",
        "실내디자인 전공생과 함께한 7회 수업입니다. 도면 그리기부터 3D 모델링, 렌더링, 패널까지 배웠습니다.",
        [
          { cat: "CAD", tools: "AutoCAD" },
          { cat: "Modeling", tools: "SketchUp" },
          { cat: "Rendering", tools: "Enscape" },
          { cat: "Graphic Design", tools: "Illustrator" },
        ]
      ),
    },
    {
      title: 'CAD & SketchUp Tutoring A',
      field: 'Software Tutoring | Interior Design',
      thumb: 'assets/images/freelance02_thumb.jpg',
      intro: { en: 'From 2D Drafts to 3D Visualization in Interior Design', ko: '도면에서 3D 공간으로, 인테리어 디자인의 시각화' },
      pages: pageRange('freelance02', 1),
      desc: projDesc(
        "Seven lessons for a student with deep construction knowledge. We turned that experience into detailed drawings and 3D images.",
        "시공을 잘 아는 분과 함께한 7회 수업입니다. 현장 지식을 자세한 도면과 3D 이미지로 옮겼습니다.",
        [
          { cat: "CAD", tools: "AutoCAD" },
          { cat: "Modeling", tools: "SketchUp" },
          { cat: "Rendering", tools: "Enscape" },
          { cat: "Presentation", tools: "Gemini, PowerPoint" },
        ]
      ),
    },
    {
      title: 'CAD & SketchUp Tutoring B',
      field: 'Software Tutoring | Interior Design',
      thumb: 'assets/images/freelance03_thumb.jpg',
      intro: { en: 'Completing Spatial Details with CAD & SketchUp Integration', ko: '캐드와 스케치업의 연동으로 완성하는 공간 디테일' },
      pages: [null],
      desc: projDesc(
        "Lessons in drawing a plan in CAD and turning it into a 3D space in SketchUp.",
        "CAD로 도면을 그리고, 그 도면을 스케치업에서 3D 공간으로 만드는 수업입니다.",
        [
          { cat: "CAD", tools: "AutoCAD" },
          { cat: "Modeling", tools: "SketchUp" },
          { cat: "Rendering", tools: "Enscape" },
        ]
      ),
    },
    {
      title: 'Architecture Software Tutoring B',
      field: 'Software Tutoring | Architecture Design',
      thumb: 'assets/images/freelance04_thumb.jpg',
      intro: { en: 'Practical 3D Modeling and Data Management for Architecture Students', ko: '건축학도를 위한 실전 3D 모델링과 데이터 관리' },
      pages: pageRange('freelance04', 1),
      desc: projDesc(
        "Sixteen lessons over eight weeks with an architecture student. We learned the tools first, then finished a studio project together.",
        "건축학과 학생과 8주 동안 16회 진행했습니다. 프로그램을 먼저 익히고, 학교 설계 과제를 끝까지 함께했습니다.",
        [
          { cat: "CAD", tools: "AutoCAD" },
          { cat: "Modeling", tools: "SketchUp, Rhino" },
          { cat: "Parametric Design", tools: "Grasshopper" },
          { cat: "Mapping", tools: "QGIS" },
          { cat: "Graphic Design", tools: "Illustrator" },
        ]
      ),
    },
    {
      title: 'Architectural Rendering Tutoring A',
      field: 'Rendering Tutoring | Architectural Visualization',
      thumb: 'assets/images/freelance05_thumb.jpg',
      intro: { en: 'Expressing Realistic Light and Texture in Architectural Spaces', ko: '건축 공간의 빛과 질감을 사실적으로 표현하는 방법' },
      pages: pageRange('freelance05', 2),
      desc: projDesc(
        "Lessons in showing one house by day and by night, with a focus on light and materials.",
        "집 한 채를 낮과 밤으로 표현하는 렌더링 수업입니다. 빛과 재질을 중심으로 다뤘습니다.",
        [
          { cat: "Modeling", tools: "Rhino" },
          { cat: "Rendering", tools: "D5 Render, V-Ray" },
        ]
      ),
    },
    {
      title: 'Interior Modeling Freelance & Tutoring A',
      field: 'Modeling & Tutoring | Residential Apartment',
      thumb: 'assets/images/freelance06_thumb.jpg',
      intro: { en: 'Modeling Residential Spaces Tailored to Lifestyles', ko: '사용자의 라이프스타일을 담은 주거 공간 모델링' },
      pages: pageRange('freelance06', 1),
      desc: projDesc(
        "I modeled an apartment in 3D and taught SketchUp from the basics over eight lessons.",
        "아파트 한 세대를 3D로 만들고, 스케치업을 기초부터 8회 가르쳤습니다.",
        [
          { cat: "Modeling", tools: "SketchUp" },
          { cat: "Rendering", tools: "Enscape" },
        ]
      ),
    },
    {
      title: 'CAD & SketchUp Tutoring C',
      field: 'Software Tutoring | Interior Design',
      thumb: 'assets/images/freelance07_thumb.jpg',
      intro: { en: 'Building Interiors through Accurate Drafting and Modeling', ko: '정확한 도면 설계와 모델링으로 구축하는 인테리어' },
      pages: pageRange('freelance07', 1),
      desc: projDesc(
        "Six lessons, from the first CAD line to a 3D model. We started online and finished in person.",
        "CAD 첫 선부터 3D 모델까지 6회로 배운 수업입니다. 온라인으로 시작해 대면으로 마무리했습니다.",
        [
          { cat: "CAD", tools: "AutoCAD" },
          { cat: "Modeling", tools: "SketchUp" },
          { cat: "Rendering", tools: "D5 Render" },
        ]
      ),
    },
    {
      title: 'Interior Modeling Freelance & Tutoring B',
      field: 'Modeling & Tutoring | Residential Apartment',
      thumb: 'assets/images/freelance08_thumb.jpg',
      intro: { en: 'Proposing Apartment Interiors with Efficient Circulation and Aesthetics', ko: '효율적인 동선과 심미성을 고려한 아파트 인테리어 제안' },
      pages: pageRange('freelance08', 2),
      desc: projDesc(
        "I modeled an apartment kitchen from its floor plan and taught the same process step by step.",
        "아파트 주방을 평면도에서 3D로 만들고, 그 과정을 차근차근 가르쳤습니다.",
        [
          { cat: "CAD", tools: "AutoCAD" },
          { cat: "Modeling", tools: "SketchUp" },
          { cat: "Rendering", tools: "D5 Render" },
        ]
      ),
    },
    {
      title: 'Practical SketchUp Tutoring A',
      field: 'Software Tutoring | Professional Workflow',
      thumb: 'assets/images/freelance09_thumb.jpg',
      intro: { en: 'Practical SketchUp Optimization Know-How for Professionals', ko: '실무에 즉시 적용 가능한 스케치업 최적화 노하우' },
      pages: pageRange('freelance09', 1),
      desc: projDesc(
        "A short online course: three lessons with only the SketchUp skills needed at work.",
        "실무에 필요한 스케치업만 골라 3회로 끝낸 온라인 수업입니다.",
        [
          { cat: "Modeling", tools: "SketchUp" },
        ]
      ),
    },
    {
      title: 'Industrial Design Tutoring A',
      field: 'Design Tutoring | Industrial Design',
      thumb: 'assets/images/freelance10_thumb.jpg',
      intro: { en: 'Translating Ideas into Products: Industrial Design Modeling', ko: '아이디어를 제품으로 구현하는 산업디자인 모델링' },
      pages: pageRange('freelance10', 3),
      desc: projDesc(
        "Six lessons in turning ideas into shapes, from basic modeling to patterns made with Grasshopper.",
        "아이디어를 형태로 만드는 6회 수업입니다. 기본 모델링부터 그래스호퍼 패턴까지 다뤘습니다.",
        [
          { cat: "CAD", tools: "AutoCAD" },
          { cat: "Modeling", tools: "SketchUp, Rhino" },
          { cat: "Parametric Design", tools: "Grasshopper" },
          { cat: "Fabrication", tools: "3D Printing, Laser Cutting" },
        ]
      ),
    },
    {
      title: 'Clinic Interior Modeling Freelance & Tutoring',
      field: 'Modeling & Tutoring | Medical Facility',
      thumb: 'assets/images/freelance11_thumb.jpg',
      intro: { en: 'Medical Space Interiors Balancing Function and Patient Psychology', ko: '기능성과 환자의 심리를 고려한 의료 공간 인테리어' },
      pages: pageRange('freelance11', 5),
      desc: projDesc(
        "I modeled and rendered a clinic with a warm, calm mood, and taught the tools used to make it.",
        "따뜻하고 편안한 분위기의 클리닉을 모델링하고 렌더링했습니다. 작업에 쓴 프로그램도 함께 가르쳤습니다.",
        [
          { cat: "Modeling", tools: "SketchUp, Rhino" },
          { cat: "Parametric Design", tools: "Grasshopper" },
        ]
      ),
    },
    {
      title: 'CAD & SketchUp Tutoring D',
      field: 'Software Tutoring | Interior Design',
      thumb: 'assets/images/freelance12_thumb.jpg',
      intro: { en: 'Highly Detailed 2D/3D Workflow for Interior Design', ko: '디테일이 살아있는 2D/3D 인테리어 워크플로우' },
      pages: pageRange('freelance12', 1),
      desc: projDesc(
        "Seven lessons at the student's office. The goal was to draw quickly and accurately without outsourcing.",
        "수강생 사무실에서 진행한 7회 수업입니다. 외주 없이 직접, 빠르고 정확하게 그리는 것이 목표였습니다.",
        [
          { cat: "CAD", tools: "AutoCAD" },
          { cat: "Modeling", tools: "SketchUp" },
          { cat: "Rendering", tools: "Enscape" },
          { cat: "Presentation", tools: "Gemini, PowerPoint" },
        ]
      ),
    },
    {
      title: 'CAD & SketchUp Tutoring E',
      field: 'Software Tutoring | Interior Design',
      thumb: 'assets/images/freelance13_thumb.jpg',
      intro: { en: 'Building a Fast and Accurate Space Design Process', ko: '빠르고 정확한 공간 디자인 프로세스 구축하기' },
      pages: [null],
      desc: projDesc(
        "Lessons in building a small house in 3D from its floor plan, including furniture and stairs.",
        "평면도 한 장으로 작은 집을 3D로 만드는 수업입니다. 가구와 계단까지 직접 넣어 봅니다.",
        [
          { cat: "CAD", tools: "AutoCAD" },
          { cat: "Modeling", tools: "SketchUp" },
        ]
      ),
    },
    {
      title: 'Overseas Architecture Design Tutoring A',
      field: 'Design Tutoring | Academic Portfolio',
      thumb: 'assets/images/freelance14_thumb.jpg',
      intro: { en: 'Exploring Logical and Experimental Designs of Overseas Architecture Schools', ko: '해외 건축대학의 논리적이고 실험적인 디자인 탐구' },
      pages: pageRange('freelance14', 3),
      desc: projDesc(
        "Online lessons for a student at a design school abroad. We practiced by modeling and rendering the Farnsworth House.",
        "해외 디자인 학교 학생과 온라인으로 진행했습니다. 판스워스 하우스를 직접 모델링하고 렌더링하며 연습했습니다.",
        [
          { cat: "CAD", tools: "AutoCAD" },
          { cat: "Modeling", tools: "SketchUp, Rhino" },
          { cat: "Parametric Design", tools: "Grasshopper" },
        ]
      ),
    },
    {
      title: 'Playground Mounting Modeling & Drawing',
      field: 'Freelance Design | Playground Facility',
      thumb: 'assets/images/freelance15_thumb.jpg',
      intro: { en: 'Mounting Design for Safe and Creative Play Spaces', ko: '안전하고 창의적인 놀이 공간을 위한 마운팅 설계' },
      pages: pageRange('pf26_playground', 1),
      desc: projDesc(
        "Play mounds shaped like a volcano and an igloo. I made the 3D models and material sections, and the manufacturer built them.",
        "화산과 이글루 모양의 놀이 언덕입니다. 3D 모델과 재료 단면은 제가 만들고, 실물은 제작처에서 만들었습니다.",
        [
          { cat: "Modeling", tools: "Rhino" },
          { cat: "Parametric Design", tools: "Grasshopper" },
          { cat: "Documentation", tools: "AutoCAD" },
        ]
      ),
    },
    {
      title: 'Hair Salon Interior Survey & Modeling',
      field: 'Survey & Modeling | Commercial Space',
      thumb: 'assets/images/freelance16_thumb.jpg',
      intro: { en: 'Commercial Space Modeling Based on Accurate Survey Data', ko: '정확한 실측 데이터를 바탕으로 한 상업 공간 모델링' },
      pages: pageRange('freelance16', 2),
      desc: projDesc(
        "I measured a hair salon on site and modeled it in 3D, with a rough stone wall as the main feature.",
        "미용실을 직접 실측하고 3D로 만들었습니다. 거친 돌 느낌의 벽이 공간의 중심입니다.",
        [
          { cat: "Modeling", tools: "Rhino" },
        ]
      ),
    },
  ];

  const DATA = {
    architecture: ARCHITECTURE_PROJECTS,
    freelance: FREELANCE_PROJECTS,
  };

  // indices refer to positions in the matching *_PROJECTS array above
  const GALLERY_GROUPS = {
    architecture: [
      { label: 'Selected Works', note: '2024 - 2026 주요 설계 작업', indices: [0, 1, 2, 3, 4] },
      { label: 'Extra Works', note: '알고리즘, 로봇, 구조 연구와 제작', indices: [5, 6, 7, 8, 9] },
      { label: 'Studies', note: 'BIM과 그래스호퍼 연습', indices: [10, 11, 12, 13] },
    ],
    freelance: [
      {
        label: 'Software & CAD Tutoring',
        note: '설계 프로그램의 기초를 다지는 튜터링',
        indices: [0, 3, 1, 2, 6, 11, 12, 8],
      },
      {
        label: 'Rendering Tutoring',
        note: '사실적인 공간 표현을 위한 렌더링 트레이닝',
        indices: [4],
      },
      {
        label: 'Interior Modeling & Tutoring',
        note: '실제 공간을 위한 모델링과 병행 튜터링',
        indices: [5, 7, 10],
      },
      {
        label: 'Design Tutoring',
        note: '개념 설계와 포트폴리오 개발 멘토링',
        indices: [9, 13],
      },
      {
        label: 'Freelance Commissions',
        note: '실측부터 도면까지, 독립 프리랜스 작업',
        indices: [14, 15],
      },
    ],
  };

  // ---------------- state ----------------
  const state = {
    screen: 'intro',
    category: null,
    projectIndex: null,
    pageIndex: 0,
    introDone: false,
  };

  const screens = {};
  document.querySelectorAll('.screen').forEach(s=>screens[s.id.replace('screen-','')] = s);

  function showScreen(name){
    Object.values(screens).forEach(s=>s.classList.remove('active'));
    screens[name].classList.add('active');
    state.screen = name;
    document.body.classList.toggle('show-chrome', name==='gallery' || name==='viewer' || name==='musicplayer');
  }

  // ================= INTRO =================
  const introSteps = document.querySelectorAll('#screen-intro .intro-step');
  const introPrompt = document.querySelector('#screen-intro .prompt');
  function runIntro(){
    introSteps.forEach((el, i)=>{
      setTimeout(()=> el.classList.add('run'), i * 900);
    });
    setTimeout(()=>{
      introPrompt.classList.add('show');
      state.introDone = true;
    }, introSteps.length * 900 + 500);
  }
  runIntro();

  function leaveIntro(){
    if(!state.introDone) return;
    goEnter();
  }
  window.addEventListener('keydown', (e)=>{
    if(state.screen==='intro'){ leaveIntro(); return; }
    if(e.code === 'Escape'){
      document.getElementById('chrome-back').click();
      return;
    }
    handleViewerKeys(e);
  });
  screens.intro.addEventListener('click', leaveIntro);

  // ================= ENTER =================
  let enterAnimated = false;
  function goEnter(){
    showScreen('enter');
    if(enterAnimated) return;
    enterAnimated = true;
    const heading = document.getElementById('about-heading');
    requestAnimationFrame(()=>{
      setTimeout(()=>{
        heading.classList.add('rest');
      }, 650);
      setTimeout(()=>{
        document.getElementById('enter-cards').classList.add('show');
        document.querySelectorAll('#enter-cards .card').forEach((c,i)=>{
          setTimeout(()=>c.classList.add('show'), i*140);
        });
      }, 950);
      setTimeout(()=>{
        document.getElementById('enter-prompt').classList.add('show');
      }, 1500);
    });
  }

  document.querySelectorAll('#enter-cards .card').forEach(card=>{
    card.addEventListener('click', ()=>{
      const cat = card.dataset.cat;
      if(cat === 'music') openMusicList(); else openGallery(cat);
    });
  });

  // touch-hold "hover" simulation for mobile (no real :hover on touch devices)
  (function(){
    const enterCards = document.getElementById('enter-cards');
    const cards = Array.from(document.querySelectorAll('#enter-cards .card'));
    let activeCard = null;
    function setActive(card){
      if(activeCard === card) return;
      if(activeCard) activeCard.classList.remove('touch-active');
      activeCard = card;
      if(activeCard) activeCard.classList.add('touch-active');
    }
    function cardAt(x, y){
      const el = document.elementFromPoint(x, y);
      return el ? el.closest('#enter-cards .card') : null;
    }
    enterCards.addEventListener('touchstart', (e)=>{
      const t = e.touches[0];
      setActive(cardAt(t.clientX, t.clientY));
    }, {passive:true});
    enterCards.addEventListener('touchmove', (e)=>{
      const t = e.touches[0];
      setActive(cardAt(t.clientX, t.clientY));
    }, {passive:true});
    enterCards.addEventListener('touchend', ()=> setActive(null));
    enterCards.addEventListener('touchcancel', ()=> setActive(null));
  })();

  // single context-aware back button, lives in the persistent chrome
  document.getElementById('chrome-back').addEventListener('click', ()=>{
    if(state.screen === 'gallery'){ goEnter(); }
    else if(state.screen === 'viewer'){ openGallery(state.category); }
    else if(state.screen === 'musicplayer'){ openMusicList(); }
  });

  // ================= GALLERY (architecture / freelance) =================
  const galleryGrid = document.getElementById('gallery-grid');
  const galleryList = document.getElementById('gallery-list');
  const galleryTitle = document.getElementById('gallery-title');
  const gallerySub = document.getElementById('gallery-sub');

  function renderProjCard(cat, p, displayNum, dataIndex){
    const card = document.createElement('button');
    const thumb = p.thumb || (p.pages && p.pages[0]);
    card.className = 'proj-card' + (thumb ? ' has-thumb' : '');
    const thumbHtml = thumb ? '<span class="pc-thumb" style="background-image:url(\''+thumb+'\')"></span>' : '';
    const fieldHtml = p.field ? '<span class="pc-field serif">'+p.field+'</span>' : '';
    card.innerHTML = thumbHtml+'<span class="pc-num serif">'+String(displayNum).padStart(2,'0')+'</span><span class="pc-title">'+p.title+'</span>'+fieldHtml;
    card.addEventListener('click', (e)=> flyToViewer(e.currentTarget, cat, dataIndex));
    galleryGrid.appendChild(card);
  }

  function openGallery(cat){
    state.category = cat;
    galleryTitle.textContent = cat.charAt(0).toUpperCase()+cat.slice(1);
    gallerySub.textContent = DATA[cat].length + ' projects — select one to view';
    galleryGrid.hidden = false;
    galleryList.hidden = true;
    galleryList.innerHTML = '';
    galleryGrid.innerHTML = '';

    const groups = GALLERY_GROUPS[cat];
    if(groups){
      let n = 1;
      groups.forEach(g=>{
        const head = document.createElement('div');
        head.className = 'gallery-section-head';
        head.innerHTML = '<span class="gs-label display">'+g.label+'</span><span class="gs-note serif">'+g.note+'</span>';
        galleryGrid.appendChild(head);
        g.indices.forEach(idx=>{
          renderProjCard(cat, DATA[cat][idx], n, idx);
          n++;
        });
      });
    } else {
      DATA[cat].forEach((p, i)=> renderProjCard(cat, p, i+1, i));
    }
    showScreen('gallery');
  }

  // ================= GALLERY (music list) =================
  function fmtDur(s){
    const m = Math.floor(s/60), sec = Math.round(s%60);
    return m+':'+String(sec).padStart(2,'0');
  }
  function openMusicList(){
    state.category = 'music';
    galleryTitle.textContent = 'Music';
    gallerySub.textContent = SONGS.length + ' tracks';
    galleryGrid.hidden = true;
    galleryGrid.innerHTML = '';
    galleryList.hidden = false;
    galleryList.innerHTML = '';
    SONGS.forEach((s, i)=>{
      const row = document.createElement('div');
      row.className = 'song-row playable';
      row.innerHTML =
        '<span class="sr-idx">'+String(i+1).padStart(2,'0')+'</span>'+
        '<span class="sr-title">'+s.title+'</span>'+
        '<span class="sr-dur">'+fmtDur(s.dur)+'</span>'+
        '<span class="sr-play"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></span>';
      row.addEventListener('click', ()=> openMusicPlayer(i));
      galleryList.appendChild(row);
    });
    showScreen('gallery');
  }

  // ================= SHARED-ELEMENT TRANSITION =================
  const fly = document.getElementById('fly');
  function flyToViewer(cardEl, cat, index){
    const r = cardEl.getBoundingClientRect();
    fly.style.left = r.left+'px'; fly.style.top = r.top+'px';
    fly.style.width = r.width+'px'; fly.style.height = r.height+'px';
    fly.classList.add('active');
    requestAnimationFrame(()=>{
      fly.style.left='0px'; fly.style.top='0px';
      fly.style.width='100vw'; fly.style.height='100vh';
      fly.style.borderRadius='0px';
    });
    setTimeout(()=>{
      openViewer(cat, index);
      fly.classList.remove('active');
      fly.style.cssText = '';
    }, 560);
  }

  // ================= VIEWER (architecture / freelance) =================
  const viewerTitle = document.getElementById('viewer-title');
  const viewerDesc = document.getElementById('viewer-desc');
  const viewerCanvas = document.getElementById('viewer-canvas');
  const viewerIntro = document.getElementById('viewer-intro');
  const viewerIntroEn = viewerIntro.querySelector('.vi-en');
  const viewerIntroKo = viewerIntro.querySelector('.vi-ko');
  const pageDots = document.getElementById('page-dots');
  const viewerBottomleft = document.getElementById('viewer-bottomleft');
  const vbHead = document.getElementById('vb-head');
  vbHead.addEventListener('click', ()=> viewerBottomleft.classList.toggle('collapsed'));
  let introTimer = null;

  function youtubeId(url){
    const m = /(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/))([\w-]{11})/.exec(url || '');
    return m ? m[1] : null;
  }

  function openViewer(cat, index, page){
    state.category = cat;
    state.projectIndex = index;
    state.pageIndex = page || 0;
    renderViewer();
    showScreen('viewer');
  }
  function renderViewer(){
    const proj = DATA[state.category][state.projectIndex];
    viewerTitle.textContent = proj.title;

    const src = proj.pages[state.pageIndex];
    const yt = youtubeId(src);
    const withIntro = state.pageIndex === 0 && !!proj.intro;
    // intro tagline: 1700ms hold + 1050ms settle transition, plus a small buffer —
    // the first page's media only reveals once the tagline has fully finished moving.
    const revealDelay = withIntro ? 2830 : 20;

    if(yt){
      viewerCanvas.innerHTML = '<iframe class="media-fadein" src="https://www.youtube.com/embed/'+yt+'?autoplay=1&mute=1&rel=0&playsinline=1&hl=en&cc_lang_pref=en" title="'+proj.title+'" style="width:100%;height:100%;border:0;" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>';
    } else if(src && src.endsWith('.mp4')){
      viewerCanvas.innerHTML = '<video class="media-fadein" src="'+src+'" autoplay muted playsinline controls style="max-width:100%;max-height:100%;"></video>';
    } else if(src){
      viewerCanvas.innerHTML = '<img class="media-fadein" src="'+src+'" alt="'+proj.title+'" style="max-width:100%;max-height:100%;object-fit:contain;">';
    } else {
      viewerCanvas.innerHTML = '<span class="placeholder-tag serif">slide '+(state.pageIndex+1)+' / '+proj.pages.length+' — awaiting content</span>';
    }
    setTimeout(()=>{
      const el = viewerCanvas.querySelector('.media-fadein'); if(el) el.classList.add('in');
    }, revealDelay);

    clearTimeout(introTimer);
    if(withIntro){
      viewerIntroEn.textContent = proj.intro.en;
      viewerIntroKo.textContent = proj.intro.ko;
      viewerIntro.classList.remove('settled');
      viewerIntro.classList.add('show');
      introTimer = setTimeout(()=> viewerIntro.classList.add('settled'), 1700);
    } else {
      viewerIntro.classList.remove('show');
      viewerIntro.classList.remove('settled');
    }

    if(proj.desc && typeof proj.desc === 'object'){
      const rows = proj.desc.programs.map(p=>
        '<div class="vd-row"><span class="vd-cat">'+p.cat+'</span> · <span class="vd-tools">'+p.tools+'</span></div>'
      ).join('');
      viewerDesc.innerHTML =
        '<div class="vd-en">'+proj.desc.en+'</div>'+
        '<div class="vd-ko serif">'+proj.desc.ko+'</div>'+
        '<div class="vd-programs">'+rows+'</div>'+
        '<div class="vd-page">'+(state.pageIndex+1)+' / '+proj.pages.length+'</div>';
    } else {
      viewerDesc.textContent = proj.desc + '  ('+(state.pageIndex+1)+'/'+proj.pages.length+')';
    }
    pageDots.innerHTML = '';
    proj.pages.forEach((_, i)=>{
      const btn = document.createElement('button');
      btn.setAttribute('aria-label', 'go to page '+(i+1));
      const d = document.createElement('span');
      if(i===state.pageIndex) d.className='on';
      btn.appendChild(d);
      btn.addEventListener('click', ()=> goToPage(i));
      pageDots.appendChild(btn);
    });
  }
  function goToPage(i){
    if(i === state.pageIndex) return;
    state.pageIndex = i;
    renderViewer();
  }
  function viewerNext(){
    const proj = DATA[state.category][state.projectIndex];
    if(state.pageIndex < proj.pages.length - 1){
      state.pageIndex++; renderViewer();
    } else {
      openGallery(state.category);
    }
  }
  function viewerPrev(){
    if(state.pageIndex > 0){
      state.pageIndex--; renderViewer();
    } else {
      openGallery(state.category);
    }
  }
  document.getElementById('viewer-next').addEventListener('click', viewerNext);
  document.getElementById('viewer-prev').addEventListener('click', viewerPrev);

  function handleViewerKeys(e){
    if(state.screen !== 'viewer') return;
    if(e.code === 'Backspace'){ e.preventDefault(); viewerPrev(); }
    else if(e.code === 'Enter' || e.code === 'Space'){ e.preventDefault(); viewerNext(); }
  }

  // ================= AUDIO ENGINE =================
  // Plain <audio> playback, files served normally from assets/audio/.
  const audioEl = document.getElementById('audio-el');
  let currentTrack = -1;

  const barCount = 40;
  const mpBars = document.getElementById('mp-bars');
  for(let i=0;i<barCount;i++){ const s=document.createElement('span'); mpBars.appendChild(s); }
  const barEls = Array.from(mpBars.querySelectorAll('span'));
  let barTimer = null;
  function startBars(){
    if(barTimer) return;
    barTimer = setInterval(()=>{
      barEls.forEach((b,i)=>{
        const wobble = Math.sin(Date.now()/220 + i*0.6) * 0.5 + 0.5;
        const h = 4 + (wobble*0.6 + Math.random()*0.4) * 58;
        b.style.height = h.toFixed(0) + 'px';
      });
    }, 90);
  }
  function stopBars(){
    clearInterval(barTimer); barTimer = null;
    barEls.forEach(b=> b.style.height = '4px');
  }

  function loadTrack(i){
    currentTrack = i;
    const s = SONGS[i];
    audioEl.src = 'assets/audio/' + s.file_web;
    audioEl.load();
    document.getElementById('mb-title').textContent = s.title;
    document.getElementById('mp-title').textContent = 'JUN';
    document.getElementById('mp-sub').textContent = s.title;
    document.getElementById('mp-desc').textContent = '이 곡에 대한 설명이 곧 추가됩니다.';
  }

  function playCurrent(){
    if(!audioEl.src) return;
    const p = audioEl.play();
    if(p && p.catch){
      p.catch(err=>{
        console.error('[audio] play() failed:', err && err.name, err && err.message);
        document.getElementById('mp-desc').textContent = '오디오 재생에 실패했어요 (' + (err && err.name || 'unknown') + ').';
      });
    }
  }
  audioEl.addEventListener('error', ()=>{
    const err = audioEl.error;
    console.error('[audio] element error:', err && err.code, err && err.message);
    document.getElementById('mp-desc').textContent = '오디오 로드 오류 (code ' + (err && err.code) + ').';
  });
  audioEl.addEventListener('play', startBars);
  audioEl.addEventListener('pause', stopBars);
  audioEl.addEventListener('ended', stopBars);

  function openMusicPlayer(i){
    loadTrack(i);
    showScreen('musicplayer');
    playCurrent();
    syncPlayIcons();
  }

  function togglePlay(){
    if(!audioEl.src) return;
    if(audioEl.paused) playCurrent(); else audioEl.pause();
    syncPlayIcons();
  }
  function nextTrack(){
    const cand = (currentTrack + 1 + SONGS.length) % SONGS.length;
    loadTrack(cand); playCurrent(); syncPlayIcons();
  }
  function prevTrack(){
    const cand = (currentTrack - 1 + SONGS.length) % SONGS.length;
    loadTrack(cand); playCurrent(); syncPlayIcons();
  }
  function syncPlayIcons(){
    const playing = audioEl.src && !audioEl.paused;
    const iconPath = playing
      ? '<path d="M7 5h4v14H7zM13 5h4v14h-4z"/>'
      : '<path d="M8 5v14l11-7z"/>';
    document.getElementById('mb-icon').innerHTML = iconPath;
    const mpPlay = document.getElementById('mp-play');
    if(mpPlay) mpPlay.innerHTML = '<svg viewBox="0 0 24 24" fill="currentColor">'+iconPath+'</svg>';
  }
  audioEl.addEventListener('play', syncPlayIcons);
  audioEl.addEventListener('pause', syncPlayIcons);
  audioEl.addEventListener('ended', nextTrack);

  document.getElementById('mb-toggle').addEventListener('click', ()=>{
    if(currentTrack<0){ loadTrack(0); playCurrent(); }
    else togglePlay();
  });
  document.getElementById('mb-next').addEventListener('click', nextTrack);
  document.getElementById('mb-prev').addEventListener('click', prevTrack);
  document.getElementById('mp-play').addEventListener('click', togglePlay);
  document.getElementById('mp-next').addEventListener('click', nextTrack);
  document.getElementById('mp-prev').addEventListener('click', prevTrack);

  // ---------------- volume / mute ----------------
  audioEl.volume = 0.8;
  let lastVolume = 0.8;
  const volInputs = [document.getElementById('mb-volume'), document.getElementById('mp-volume')];
  const muteBtns = [document.getElementById('mb-mute'), document.getElementById('mp-mute')];
  const volIcons = [document.getElementById('mb-vol-icon'), document.getElementById('mp-vol-icon')];

  const ICON_VOL_UP = '<path d="M3 9v6h4l5 5V4L7 9H3z"/><path d="M16.5 12c0-1.77-1-3.29-2.5-4.03v8.06c1.5-.74 2.5-2.26 2.5-4.03z"/>';
  const ICON_VOL_MUTE = '<path d="M3 9v6h4l5 5V4L7 9H3z"/><path d="M19 12l2.5-2.5-1-1L18 11l-2.5-2.5-1 1L17 12l-2.5 2.5 1 1L18 13l2.5 2.5 1-1z"/>';

  function syncVolumeUI(){
    const pct = Math.round((audioEl.muted ? 0 : audioEl.volume) * 100);
    volInputs.forEach(inp=>{ if(inp) inp.value = pct; });
    volIcons.forEach(icon=>{ if(icon) icon.innerHTML = (audioEl.muted || audioEl.volume===0) ? ICON_VOL_MUTE : ICON_VOL_UP; });
  }
  volInputs.forEach(inp=>{
    if(!inp) return;
    inp.addEventListener('input', ()=>{
      const v = Number(inp.value)/100;
      audioEl.muted = false;
      audioEl.volume = v;
      lastVolume = v || lastVolume;
      syncVolumeUI();
    });
  });
  muteBtns.forEach(btn=>{
    if(!btn) return;
    btn.addEventListener('click', ()=>{
      audioEl.muted = !audioEl.muted;
      syncVolumeUI();
    });
  });
  syncVolumeUI();

  // ================= DM BOX =================
  // Messages now go through the Worker's /api/messages endpoint (backed by KV),
  // which also forwards a notification to Discord server-side. This means the
  // webhook URL is no longer exposed in client code, and Jun's replies (sent
  // from /admin.html) show up here via polling, without a page reload.
  const dmHead = document.getElementById('dm-head');
  const dmBox = document.getElementById('dmbox');
  const dmThread = document.getElementById('dm-thread');
  const dmInput = document.getElementById('dm-input');

  dmHead.addEventListener('click', ()=> dmBox.classList.toggle('collapsed'));

  let renderedMsgIds = new Set();
  function renderDmMessages(messages){
    const empty = dmThread.querySelector('.dm-empty');
    let added = false;
    messages.forEach(m=>{
      if(renderedMsgIds.has(m.id)) return;
      renderedMsgIds.add(m.id);
      if(empty) empty.remove();
      const p = document.createElement('p');
      p.className = 'dm-msg';
      const who = m.who === 'jun' ? 'Jun' : 'You';
      p.innerHTML = '<b>'+who+'</b> · '+String(m.text).replace(/</g,'&lt;');
      dmThread.appendChild(p);
      added = true;
    });
    if(added) dmThread.scrollTop = dmThread.scrollHeight;
  }
  function addSystemNote(text){
    const p = document.createElement('p');
    p.className = 'dm-msg';
    p.innerHTML = '<b>system</b> · '+text;
    dmThread.appendChild(p);
    dmThread.scrollTop = dmThread.scrollHeight;
  }

  async function pollDmThread(){
    try{
      const res = await fetch('/api/messages');
      if(!res.ok) return;
      const data = await res.json();
      renderDmMessages(data.messages || []);
    }catch(e){
      // silent — this just means the live-poll tick failed, next tick retries
    }
  }
  pollDmThread();
  setInterval(pollDmThread, 6000);

  async function sendDm(){
    const text = dmInput.value.trim();
    if(!text) return;
    const where = state.category ? (state.category+(state.projectIndex!=null?' / project '+(state.projectIndex+1):'')) : state.screen;
    dmInput.value = '';

    try{
      const res = await fetch('/api/messages', {
        method: 'POST',
        headers: {'Content-Type':'application/json'},
        body: JSON.stringify({ text, where })
      });
      if(res.ok){
        const data = await res.json();
        if(data.entry) renderDmMessages([data.entry]);
      } else {
        addSystemNote('전송 실패 (status '+res.status+').');
      }
    }catch(err){
      addSystemNote('전송 실패 — 네트워크 문제로 전달되지 않았어요. (이메일로 직접 연락해주세요)');
      console.error('DM send error', err);
    }
  }
  document.getElementById('dm-send').addEventListener('click', sendDm);
  dmInput.addEventListener('keydown', (e)=>{ if(e.key==='Enter'){ e.preventDefault(); sendDm(); } });

})();
