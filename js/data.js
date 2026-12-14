/*
  Toàn bộ nội dung của web nằm trong file này.
  Chuỗi song ngữ viết dạng { vi: "...", en: "..." }. Chuỗi giống nhau ở cả hai ngôn ngữ viết thường.

  Thêm ảnh/GIF cho dự án: chép file vào assets/projects/ rồi điền vào "images", ví dụ
    images: [{ src: "assets/projects/alzheimer-1.gif", alt: { vi: "Xem đường đi mẫu", en: "Watching the guide route" } }]
  Thêm ghi chú devlog: điền vào "devlog", ví dụ
    devlog: [{ date: "2026-12-01", text: { vi: "...", en: "..." } }]
*/
window.SITE = {
  profile: {
    name: { vi: "Tiêu Bình Vỹ", en: "Tieu Binh Vy" },
    nickname: "PannZiii",
    role: { vi: "Lập trình viên game Unity", en: "Unity game developer" },
    availability: {
      vi: "Làm việc toàn thời gian tại TP.HCM từ 20/12/2026",
      en: "Available full-time on-site in Ho Chi Minh City from 20 December 2026"
    },
    summary: {
      vi: "Sinh viên năm cuối Đại học Cần Thơ, một mình làm trọn một game 3D bằng Unity 6 và C#.",
      en: "Final-year student at Can Tho University who built a complete 3D game alone in Unity 6 and C#."
    },
    highlights: [
      { value: { vi: "25.000", en: "25,000" }, label: { vi: "dòng C#", en: "lines of C#" } },
      { value: "470+", label: { vi: "test tự động", en: "automated tests" } },
      { value: "60 FPS", label: { vi: "ở 1080p", en: "at 1080p" } }
    ],
    email: "tieubinhvy@gmail.com",
    github: "https://github.com/Pannnziii",
    cv: {
      vi: "assets/cv/CV_TieuBinhVy_Unity_VI.pdf",
      en: "assets/cv/CV_TieuBinhVy_Unity_EN.pdf"
    }
  },

  projects: [
    {
      id: "alzheimer",
      emblem: "graph",
      title: "Alzheimer Spatial Memory",
      kind: { vi: "Game 3D huấn luyện trí nhớ không gian", en: "3D spatial memory training game" },
      context: { vi: "Luận văn tốt nghiệp", en: "Graduation thesis" },
      role: { vi: "Phát triển một mình", en: "Sole developer" },
      period: { vi: "08/2026 đến nay", en: "Aug 2026 to present" },
      tech: ["Unity 6 (URP)", "C#", "Editor scripting", "NavMesh", "Input System", "SQLite", "Firebase", "React", "Blender"],
      pitch: {
        vi: "Người bệnh xem một đường đi mẫu trong ngôi nhà 3 tầng, rồi tự đi lại và làm lại các việc từ trí nhớ.",
        en: "Patients watch a guided route through a 3-floor house, then walk it and redo the tasks from memory."
      },
      images: [],
      links: [{ label: { vi: "Mở web dashboard", en: "Open the web dashboard" }, url: "https://alzheimerspatialmemory.web.app" }],
      sourceNote: { vi: "Mã nguồn cung cấp khi được yêu cầu.", en: "Source code available on request." },
      challenges: [
        {
          problem: { vi: "Mỗi cấp độ cần một đường đi khác, đủ khó mà vẫn đi được.", en: "Each difficulty needs a different route that is harder but still walkable." },
          solution: {
            vi: "Waypoint graph 76 node, 105 cạnh trên 3 tầng. A* và Yen's K-Shortest Paths chọn đường theo cấp độ, NavMesh dẫn đường tránh đồ đạc.",
            en: "A 76-node, 105-edge waypoint graph over 3 floors. A* and Yen's K-Shortest Paths pick routes per difficulty, and NavMesh steers them around furniture."
          }
        },
        {
          problem: { vi: "Chấm xem người chơi đi giống đường mẫu đến đâu.", en: "Scoring how closely the player followed the guide route." },
          solution: { vi: "So sánh hai đường đi bằng Dynamic Time Warping.", en: "Compare the two paths with Dynamic Time Warping." }
        },
        {
          problem: { vi: "Game khựng ở khung hình cuối lượt khi chấm điểm.", en: "The game hitched on the last frame of a round while scoring." },
          solution: {
            vi: "Chuyển tính DTW sang luồng nền, khung hình cuối lượt giảm từ 49 ms xuống 36–39 ms.",
            en: "Moved DTW to a background thread, cutting the end-of-round frame from 49 ms to 36–39 ms."
          }
        },
        {
          problem: { vi: "Menu bị đứng khi tải scene game.", en: "The menu froze while the game scene loaded." },
          solution: { vi: "Tải scene phía sau một màn hình loading.", en: "Load the scene behind a loading screen." }
        },
        {
          problem: { vi: "Một người khó tự kiểm thử lại toàn bộ lượt chơi sau mỗi thay đổi.", en: "One person cannot replay the whole session by hand after every change." },
          solution: {
            vi: "Bot AutoPlay chơi trọn lượt qua thao tác UI thật, báo điểm kẹt, lỗi console và FPS.",
            en: "An AutoPlay bot plays full sessions through real UI input and reports stuck points, console errors and FPS."
          }
        }
      ],
      built: [
        {
          title: { vi: "Gameplay", en: "Gameplay" },
          text: {
            vi: "Một vòng chơi từ hướng dẫn, xem đường mẫu, tái hiện từ trí nhớ đến chấm điểm và kết quả. Nhặt, mang, đặt đồ vật; mở cửa, ngăn kéo, tủ lạnh. Chơi trọn vẹn trên bản build Windows.",
            en: "One session loop: tutorial, watch the route, recreate it from memory, scoring and results. Pick up, carry and place objects; open doors, drawers and the fridge. Playable end to end in a Windows build."
          }
        },
        {
          title: { vi: "Độ khó thích ứng", en: "Adaptive difficulty" },
          text: {
            vi: "3 lần đạt thì lên cấp, 2 lần sai thì xuống; mở thêm tầng, ánh sáng ban đêm và mưa/sấm. Được kiểm chứng bằng mô phỏng bệnh nhân ảo.",
            en: "3 passes move up a level and 2 fails move down, unlocking more floors, night lighting and rain or thunder. Validated with a virtual-patient simulation."
          }
        },
        {
          title: { vi: "Nhân vật và môi trường", en: "Character and environment" },
          text: {
            vi: "Dựng ngôi nhà bằng Blender. Character controller với animation Mixamo nhiều layer, avatar mask và IK vươn tay.",
            en: "House modelled in Blender. Character controller with layered Mixamo animation, avatar masks and hand-reach IK."
          }
        },
        {
          title: { vi: "Công cụ Editor", en: "Editor tools" },
          text: {
            vi: "30 script Editor: sinh lại menu, HUD, ánh sáng, thời tiết và danh mục nhiệm vụ từ code; nhập waypoint graph; tối ưu texture ngôi nhà. Thay đổi scene tái lập được và review được qua Git.",
            en: "30 Editor scripts: rebuild menus, HUD, lighting, weather and task catalogs from code, import the waypoint graph, optimise house textures. Scene changes are reproducible and reviewable in Git."
          }
        },
        {
          title: { vi: "Dữ liệu và đồng bộ", en: "Data and sync" },
          text: {
            vi: "SQLite offline-first, đồng bộ Firebase Firestore qua REST client tự viết có retry backoff; web dashboard React cho bác sĩ theo dõi tiến trình.",
            en: "Offline-first SQLite synced to Firebase Firestore through a custom REST client with retry backoff, plus a React dashboard for doctors to track progress."
          }
        }
      ],
      metrics: [
        { label: { vi: "Tốc độ khung hình ở 1080p, RTX 3050 Ti", en: "Frame rate at 1080p, RTX 3050 Ti" }, value: { vi: "Giữ 60 FPS; 117 FPS khi bỏ giới hạn, 1% low 75", en: "Holds 60 FPS; 117 FPS uncapped, 1% low 75" } },
        { label: { vi: "Soak test 22 phút, 12 lượt", en: "22-minute, 12-session soak test" }, value: { vi: "Managed heap 4–8 MB, tăng khoảng 3 MB mỗi lượt", en: "Managed heap 4–8 MB, about 3 MB growth per session" } },
        { label: { vi: "Mã nguồn", en: "Codebase" }, value: { vi: "Khoảng 25.000 dòng C#, 8 assembly definition", en: "About 25,000 lines of C#, 8 assembly definitions" } },
        { label: { vi: "Kiểm thử", en: "Tests" }, value: { vi: "Hơn 470 test EditMode/PlayMode", en: "470+ EditMode and PlayMode tests" } }
      ],
      devlog: []
    },
    {
      id: "nim",
      emblem: "stones",
      title: "NIM Game 3D",
      kind: { vi: "Game chiến thuật 3D", en: "3D strategy game" },
      context: { vi: "Dự án cá nhân", en: "Personal project" },
      role: { vi: "Phát triển một mình", en: "Sole developer" },
      period: { vi: "11/2025", en: "Nov 2025" },
      tech: ["Unity 6 (URP)", "C#", "uGUI", "TextMesh Pro", "PlayerPrefs"],
      pitch: {
        vi: "Trò bốc đá trên bàn cổ ngữ: mỗi lượt lấy từ 1 đến k viên, ai lấy viên cuối cùng thì thắng.",
        en: "A take-away game on a rune table: take 1 to k stones per turn, and whoever takes the last one wins."
      },
      images: [],
      links: [],
      challenges: [
        {
          problem: { vi: "Cần một đối thủ máy cho cả người mới lẫn người muốn thử thách.", en: "The computer opponent had to suit both beginners and players who want a challenge." },
          solution: {
            vi: "Mức Dễ đi ngẫu nhiên. Mức Khó dùng chiến lược tối ưu theo n mod (k+1). Hệ thống gợi ý làm nổi bật nước đi tối ưu.",
            en: "Easy moves at random. Hard plays the optimal n mod (k+1) strategy. A hint system highlights the best move."
          }
        },
        {
          problem: { vi: "Đặt các viên đá lên bàn mà không chồng lên nhau.", en: "Placing stones on the table without overlaps." },
          solution: { vi: "Đặt bằng raycast có kiểm tra chồng lấn, triệu hồi từng viên bằng coroutine.", en: "Raycast placement with overlap checks, summoning stones one by one with a coroutine." }
        }
      ],
      built: [
        { title: { vi: "Chế độ chơi", en: "Modes" }, text: { vi: "PvP và PvE, luật lấy tối đa 3–6 viên hoặc ngẫu nhiên, lưu và chơi tiếp.", en: "PvP and PvE, max take of 3 to 6 or random, save and continue." } },
        { title: { vi: "Giao diện", en: "Interface" }, text: { vi: "Song ngữ Anh và Việt, menu tạm dừng.", en: "English and Vietnamese UI, pause menu." } },
        { title: { vi: "Hình ảnh", en: "Visuals" }, text: { vi: "Đá phát sáng nhấp nháy theo hàm sin, camera quan sát tự do.", en: "Sine-based emission flicker on the stones and a free-look camera." } }
      ],
      metrics: [],
      devlog: []
    },
    {
      id: "kitchen",
      emblem: "loop",
      title: "Kitchen Chaos",
      kind: { vi: "Game nấu ăn arcade", en: "Arcade cooking game" },
      context: { vi: "Dự án học tập theo khóa của Code Monkey", en: "Learning project following Code Monkey's course" },
      role: { vi: "Tự học", en: "Self-study" },
      period: { vi: "09/2026 đến 11/2026", en: "Sep to Nov 2026" },
      tech: ["Unity 6 (URP)", "C#", "ScriptableObject", "Input System", "Cinemachine"],
      pitch: {
        vi: "Làm lại hoàn chỉnh một game nấu ăn để nắm kiến trúc Unity chuẩn: cắt, chiên, bày đĩa và giao đơn đúng giờ.",
        en: "A full rebuild of a cooking game to learn standard Unity architecture: cut, fry, plate and deliver orders on time."
      },
      images: [],
      links: [],
      challenges: [
        {
          problem: { vi: "Các quầy bếp và giao diện cần giao tiếp mà không phụ thuộc chặt vào nhau.", en: "Counters and UI need to talk to each other without tight coupling." },
          solution: { vi: "Thiết kế hướng sự kiện bằng C# event và interface IKitchenObjectParent, IHasProgress.", en: "Event-driven design with C# events and the IKitchenObjectParent and IHasProgress interfaces." }
        }
      ],
      built: [
        { title: { vi: "Vòng chơi", en: "Game loop" }, text: { vi: "Quầy bếp, ghép món, giao đơn, state machine cho luồng game.", en: "Counters, plate assembly, order delivery and a game-state machine." } },
        { title: { vi: "Dữ liệu", en: "Data" }, text: { vi: "Công thức món ăn lưu bằng ScriptableObject.", en: "Recipes stored as ScriptableObjects." } },
        { title: { vi: "Hoàn thiện", en: "Polish" }, text: { vi: "Âm thanh, menu tạm dừng và đổi phím.", en: "Audio, pause menu and key rebinding." } }
      ],
      metrics: [],
      devlog: []
    }
  ],

  /* "used" là id của các dự án đã dùng kỹ năng đó */
  skills: [
    {
      group: { vi: "Unity và gameplay", en: "Unity and gameplay" },
      items: [
        { name: "C#", used: ["alzheimer", "nim", "kitchen"] },
        { name: "Unity 6 (URP)", used: ["alzheimer", "nim", "kitchen"] },
        { name: { vi: "Lập trình Editor và công cụ nội bộ", en: "Editor scripting and internal tools" }, used: ["alzheimer"] },
        { name: "New Input System", used: ["alzheimer", "kitchen"] },
        { name: "Animator: layer, avatar mask, IK", used: ["alzheimer"] },
        { name: "NavMesh", used: ["alzheimer"] },
        { name: "ScriptableObject", used: ["kitchen"] },
        { name: { vi: "Thiết kế hướng sự kiện", en: "Event-driven design" }, used: ["kitchen"] },
        { name: "uGUI, TextMesh Pro", used: ["nim"] },
        { name: "Coroutine, raycast", used: ["nim"] },
        { name: "Cinemachine", used: ["kitchen"] }
      ]
    },
    {
      group: { vi: "Thuật toán cho game", en: "Game algorithms" },
      items: [
        { name: "A*, Yen's K-Shortest Paths", used: ["alzheimer"] },
        { name: "Dynamic Time Warping", used: ["alzheimer"] },
        { name: { vi: "Độ khó thích ứng", en: "Adaptive difficulty" }, used: ["alzheimer"] },
        { name: { vi: "AI đối thủ theo lý thuyết trò chơi", en: "Game-theory opponent AI" }, used: ["nim"] }
      ]
    },
    {
      group: { vi: "Hiệu năng và chất lượng", en: "Performance and quality" },
      items: [
        { name: "Unity Profiler", used: ["alzheimer"] },
        { name: { vi: "Đa luồng (Task.Run)", en: "Background threads (Task.Run)" }, used: ["alzheimer"] },
        { name: { vi: "Theo dõi bộ nhớ và soak test", en: "Memory tracking and soak testing" }, used: ["alzheimer"] },
        { name: "Unity Test Framework", used: ["alzheimer"] }
      ]
    },
    {
      group: { vi: "Dữ liệu, tích hợp và công cụ", en: "Data, integration and tools" },
      items: [
        { name: "SQLite, Firebase REST API", used: ["alzheimer"] },
        { name: "glTFast, Newtonsoft JSON", used: ["alzheimer"] },
        { name: "React, Tailwind CSS", used: ["alzheimer"] },
        { name: "Blender", used: ["alzheimer"] },
        { name: "PlayerPrefs", used: ["nim"] },
        { name: "Git/GitHub, JetBrains Rider, Visual Studio", used: [] },
        { name: { vi: "Phát triển có hỗ trợ AI (Claude Code)", en: "AI-assisted development (Claude Code)" }, used: [] },
        { name: { vi: "C (học phần), Java (đồ án môn học)", en: "C (coursework), Java (course project)" }, used: [] }
      ]
    }
  ],

  languages: [
    { vi: "Tiếng Việt: tiếng mẹ đẻ", en: "Vietnamese: native" },
    { vi: "Tiếng Anh: đọc và viết tài liệu kỹ thuật. TOEIC Listening & Reading 605 (11/2026)", en: "English: reads and writes technical documentation. TOEIC Listening & Reading 605 (Nov 2026)" }
  ],

  interests: {
    vi: "Chơi và phân tích thiết kế game: meta-progression của roguelite (Risk of Rain 2), cân bằng 4v1 (Dead by Daylight), co-op (Phasmophobia, Supermarket Together), đội hình và kinh tế gacha (Reverse: 1999, Limbus Company). Dựng mô hình 3D bằng Blender.",
    en: "Playing and analysing game design: roguelite meta-progression (Risk of Rain 2), 4v1 balance (Dead by Daylight), co-op (Phasmophobia, Supermarket Together), team-building and gacha economies (Reverse: 1999, Limbus Company). 3D modelling in Blender."
  },

  /* "from" dùng để biết mốc nào còn ở phía trước */
  quests: [
    { from: "2023-09-01", when: "2023", title: { vi: "Vào Đại học Cần Thơ", en: "Started at Can Tho University" }, text: { vi: "Ngành Kỹ thuật phần mềm, Trường Công nghệ Thông tin và Truyền thông. GPA 3.69/4.00. Học phần liên quan: Cấu trúc dữ liệu và Giải thuật, Bảo trì phần mềm, Kiểm chứng mô hình, Internet of Things.", en: "Software Engineering, College of Information and Communication Technology. GPA 3.69/4.00. Relevant courses: Data Structures and Algorithms, Software Maintenance, Model Checking, Internet of Things." } },
    { from: "2025-11-01", when: "11/2025", title: "NIM Game 3D", text: { vi: "Dự án game 3D cá nhân.", en: "Personal 3D game project." }, project: "nim" },
    { from: "2026-08-01", when: { vi: "08/2026 đến nay", en: "Aug 2026 to now" }, title: { vi: "Luận văn tốt nghiệp", en: "Graduation thesis" }, text: { vi: "Một mình phát triển game huấn luyện trí nhớ không gian cho bệnh nhân Alzheimer.", en: "Building a spatial memory training game for Alzheimer's patients on my own." }, project: "alzheimer" },
    { from: "2026-09-01", when: { vi: "09 đến 11/2026", en: "Sep to Nov 2026" }, title: "Kitchen Chaos", text: { vi: "Tự học kiến trúc Unity theo khóa của Code Monkey.", en: "Self-study of Unity architecture with Code Monkey's course." }, project: "kitchen" },
    { from: "2026-11-01", when: "11/2026", title: "TOEIC 605", text: { vi: "Nghe 370, Đọc 235.", en: "Listening 370, Reading 235." } },
    { from: "2026-12-20", when: "20/12/2026", title: { vi: "Sẵn sàng làm việc toàn thời gian", en: "Ready for full-time work" }, text: { vi: "Làm việc tại TP.HCM.", en: "On-site in Ho Chi Minh City." } },
    { from: "2027-04-01", when: "04/2027", title: { vi: "Tốt nghiệp (dự kiến)", en: "Graduation (expected)" }, text: { vi: "Đại học Cần Thơ.", en: "Can Tho University." } }
  ],

  ui: {
    menu: { vi: "Menu chính", en: "Main menu" },
    levels: { vi: "Dự án", en: "Projects" },
    stats: { vi: "Kỹ năng", en: "Skills" },
    quests: { vi: "Hành trình", en: "Journey" },
    coop: { vi: "Liên hệ", en: "Contact" },
    settings: { vi: "Cài đặt", en: "Settings" },
    levelsIntro: { vi: "Chọn một màn để xem dự án.", en: "Pick a level to open a project." },
    statsIntro: { vi: "Mỗi kỹ năng gắn với dự án đã dùng nó.", en: "Every skill links to the projects that used it." },
    coopIntro: { vi: "Cần thêm một người vào đội? Gửi email cho mình.", en: "Need one more on the team? Send me an email." },
    challenges: { vi: "Điểm khó đã giải", en: "Problems solved" },
    built: { vi: "Phần đã làm", en: "What I built" },
    metrics: { vi: "Số đo", en: "Measurements" },
    tech: { vi: "Công nghệ", en: "Tech" },
    devlog: "Devlog",
    allLevels: { vi: "Tất cả dự án", en: "All projects" },
    nextLevel: { vi: "Dự án tiếp theo", en: "Next project" },
    upcoming: { vi: "Sắp tới", en: "Upcoming" },
    languages: { vi: "Ngôn ngữ", en: "Languages" },
    interests: { vi: "Ngoài giờ làm", en: "Off the clock" },
    copyEmail: { vi: "Sao chép email", en: "Copy email" },
    copied: { vi: "Đã sao chép email", en: "Email copied" },
    copyFail: { vi: "Không sao chép được. Hãy bôi đen địa chỉ để chép.", en: "Could not copy. Select the address to copy it." },
    sendEmail: { vi: "Gửi email", en: "Send email" },
    downloadCv: { vi: "Tải CV tiếng Việt (PDF)", en: "Download CV in English (PDF)" },
    downloadCvOther: { vi: "Tải CV tiếng Anh (PDF)", en: "Download CV in Vietnamese (PDF)" },
    language: { vi: "Ngôn ngữ hiển thị", en: "Display language" },
    sound: { vi: "Âm thanh menu", en: "Menu sounds" },
    on: { vi: "Bật", en: "On" },
    off: { vi: "Tắt", en: "Off" },
    keys: { vi: "Phím ↑ ↓ để chọn, Enter để mở, Esc để quay lại.", en: "Use ↑ ↓ to choose, Enter to open, Esc to go back." },
    routeInfo: { vi: "Đường tìm được qua {edges} cạnh. A* đã duyệt {explored} trên 76 node.", en: "Path found over {edges} edges. A* explored {explored} of 76 nodes." },
    nim: {
      title: { vi: "Chơi thử", en: "Play it" },
      note: { vi: "Bản viết lại cho web để thử luật và máy mức Khó, không phải bản Unity.", en: "A web rewrite to try the rules and the Hard opponent, not the Unity build." },
      maxTake: { vi: "Lấy tối đa", en: "Max take" },
      random: { vi: "Ngẫu nhiên", en: "Random" },
      level: { vi: "Máy", en: "Opponent" },
      easy: { vi: "Dễ", en: "Easy" },
      hard: { vi: "Khó", en: "Hard" },
      take: { vi: "Lấy {x}", en: "Take {x}" },
      hint: { vi: "Gợi ý", en: "Hint" },
      again: { vi: "Ván mới", en: "New game" },
      yourTurn: { vi: "Còn {n} viên. Lượt bạn, lấy từ 1 đến {k} viên.", en: "{n} stones left. Your turn: take 1 to {k}." },
      botTook: { vi: "Máy lấy {x}.", en: "The computer took {x}." },
      thinking: { vi: "Bạn lấy {x}. Còn {n} viên, máy đang tính.", en: "You took {x}. {n} left, the computer is thinking." },
      won: { vi: "Bạn lấy viên cuối cùng. Bạn thắng!", en: "You took the last stone. You win!" },
      lost: { vi: "Máy lấy viên cuối cùng. Máy thắng.", en: "The computer took the last stone. It wins." },
      hintMove: { vi: "Lấy {x} viên để số còn lại chia hết cho {m}.", en: "Take {x} so that what remains is a multiple of {m}." },
      hintNone: { vi: "Số đá đang chia hết cho {m}: không có nước chắc thắng.", en: "The count is a multiple of {m}: there is no winning move." }
    },
    highlightsFrom: { vi: "Số liệu từ game luận văn", en: "Figures from the thesis game" },
    viewProjects: { vi: "Xem dự án", en: "View projects" },
    cvButton: { vi: "Tải CV", en: "Download CV" },
    playNim: { vi: "Chơi thử game", en: "Play a game" }
  }
};
