export interface ToolStage {
  id: number;
  title: string;
  levelLabel: string;
  description: string;
}

export interface ToolFirstUseStep {
  title: string;
  detail: string;
  command?: string;
  whatToLookFor: string;
}

export interface ToolGuide {
  id: string;
  stageId: number;
  name: string;
  englishSubtitle: string;
  categoryLabel: string;
  officialUrl: string;
  secondaryUrl?: {
    label: string;
    url: string;
  };
  osSupport: string;
  license: string;
  difficulty: 'مبتدئ' | 'متوسط' | 'متقدم';
  relatedModuleId: number;
  prerequisites?: string;
  whatIsIt: string;
  whyItMatters: string;
  safetyNote: string;
  installSteps: string[];
  firstUseSteps: ToolFirstUseStep[];
}

export interface OfficialPlatform {
  id: string;
  name: string;
  category: string;
  level: string;
  url: string;
  costNote: string;
  whatIsIt: string;
  howToStart: string[];
}

export const TOOL_STAGES: ToolStage[] = [
  {
    id: 1,
    title: '1. بيئة التدريب الآمنة',
    levelLabel: 'الأساس قبل أي أداة',
    description:
      'بدل ما تطبّق على نظامك الأساسي أو تمسح Windows، هتجهّز هنا كمبيوتر وهمي معزول ونظام Linux ومحرر كود منظم.',
  },
  {
    id: 2,
    title: '2. البرمجة وفك الترميز',
    levelLabel: 'مبتدئ عملي',
    description:
      'الأدوات دي بتخليك تفحص ملفات السجل (Logs) وتفك تشفير أو ترميز النصوص المشبوهة بنفسك خطوة بخطوة.',
  },
  {
    id: 3,
    title: '3. الشبكات والفحص الدفاعي',
    levelLabel: 'متوسط',
    description:
      'هنا هتشوف بعينك إزاي البيانات بتسافر على الشبكة، وتفحص إيه البرامج والمنافذ المفتوحة على جهازك إنت.',
  },
  {
    id: 4,
    title: '4. أمان الويب والتحليل الجنائي',
    levelLabel: 'متقدم / تخصصي',
    description:
      'أدوات حقيقية بيستخدمها مهندسو أمان المواقع والمحققون الرقميون — مع التزام كامل بالقانون والتجربة المعزولة.',
  },
];

export const TOOL_GUIDES: ToolGuide[] = [
  {
    id: 'tool-virtualbox',
    stageId: 1,
    name: 'Oracle VirtualBox',
    englishSubtitle: 'Virtual Machine Hypervisor',
    categoryLabel: 'كمبيوتر وهمي معزول',
    officialUrl: 'https://www.virtualbox.org/wiki/Downloads',
    osSupport: 'Windows · macOS · Linux',
    license: 'مجاني (مفتوح المصدر للأساس)',
    difficulty: 'مبتدئ',
    relatedModuleId: 6,
    whatIsIt:
      'VirtualBox هو برنامج Hypervisor مجاني يتيح لك تشغيل أنظمة تشغيل كاملة (مثل Ubuntu أو Kali Linux) كأجهزة وهمية معزولة (Virtual Machines) داخل جهازك الأساسي دون التأثير على نظام Windows أو ملفاتك الحقيقية.',
    whyItMatters:
      'لو غلطت جوه الجهاز الوهمي أو حذفت ملف نظام، تقدر ترجع لنقطة حفظ (Snapshot) في ثواني أو تمسح الجهاز الوهمي كله وWindows عندك مش بيتأثر نهائيًا.',
    safetyNote:
      'دايمًا استخدم VirtualBox للتدريب بدل ما تثبت أدوات تجريبية أو أنظمة جديدة على جهازك الشخصي مباشرة.',
    installSteps: [
      'افتح صفحة التحميل الرسمية من الزرار اللي تحت.',
      'تحت عنوان VirtualBox Platform Packages، لو جهازك Windows اضغط على Windows hosts (ولو Mac أو Linux اختار النسخة المناسبة ليك).',
      'بعد ما ملف التثبيت يتحمّل، افتحه واضغط Next ووافق على الإعدادات الافتراضية لحد Install.',
      'أثناء التثبيت هيظهر تنبيه إن كارت الشبكة هيفصل ثواني ويرجع يشتغل — ده طبيعي جدًا، اضغط Yes.',
      'بعد ما يخلص، افتح البرنامج من قائمة Start وتأكد إن الواجهة الزرقاء بتفتح معاك.',
    ],
    firstUseSteps: [
      {
        title: 'تجهيز مجلد لحفظ أجهزتك الوهمية',
        detail:
          'من جوه VirtualBox افتح قائمة File ثم Preferences (أو Settings)، واتأكد إن المسار Default Machine Folder فيه مساحة فاضية على الأقل 30 جيجابايت.',
        whatToLookFor:
          'مسار واضح زي D:\\VirtualBox VMs أو مسار على هارد فيه مساحة كافية عشان النظام الوهمي ميتقلش جهازك.',
      },
      {
        title: 'فهم زر Snapshot قبل ما تبدأ',
        detail:
          'بعد ما تنشئ أول جهاز وهمي (مثلًا Ubuntu في الخطوة الجاية)، تقدر تضغط كليك يمين عليه وتختار Take Snapshot وتسميها "بداية نظيفة".',
        whatToLookFor:
          'وجود نقطة حفظ تقدر ترجع لها في أي وقت لو عملت تجربة وعاوز ترجع النظام لحالته الأولى.',
      },
    ],
  },
  {
    id: 'tool-ubuntu',
    stageId: 1,
    name: 'Ubuntu Linux (أو عبر WSL)',
    englishSubtitle: 'Ubuntu Desktop / WSL',
    categoryLabel: 'نظام تشغيل Linux للتعلم',
    officialUrl: 'https://ubuntu.com/download/desktop',
    secondaryUrl: {
      label: 'تشغيل Ubuntu داخل Windows عبر WSL',
      url: 'https://ubuntu.com/wsl',
    },
    osSupport: 'Windows (عبر WSL أو VirtualBox) · Linux · macOS',
    license: 'مجاني ومفتوح المصدر',
    difficulty: 'مبتدئ',
    relatedModuleId: 6,
    prerequisites: 'موصى به تثبيت VirtualBox الأول (أو استخدام WSL الخفيف على Windows 10/11).',
    whatIsIt:
      'أغلب السيرفرات ومواقع الإنترنت في العالم شغالة بنظام اسمه Linux (بديل مجاني لـ Windows). و Ubuntu هي أسهل وأشهر توزيعة (نسخة) من Linux للمبتدئين — تقدر تشغّلها كجهاز وهمي جوه VirtualBox، أو تفتح الطرفية بتاعتها مباشرة جوه Windows بطريقة رسمية خفيفة اسمها WSL.',
    whyItMatters:
      'بدل ما تحفظ أوامر على ورق، وجود Ubuntu قدامك بيخليك تتعود على الملفات والصلاحيات وشاشة الأوامر (Terminal) زي اللي هتلاقيها في شغل الأمن السيبراني الحقيقي.',
    safetyNote:
      'لو هتستخدم ملف ISO من صفحة Ubuntu Desktop، شغّله جوه VirtualBox فقط ومتختارش تثبيته مكان Windows إلا لو عارف كويس إنت بتعمل إيه.',
    installSteps: [
      'الطريقة الأخف لمستخدمي Windows 10/11 (WSL): افتح قائمة Start، اكتب PowerShell، كليك يمين عليه واختار Run as administrator.',
      'اكتب الأمر اللي تحت في خطوة الاستخدام الأولى عشان ينزل WSL و Ubuntu من Microsoft تلقائيًا.',
      'بعد إعادة تشغيل الجهاز، افتح Ubuntu من قائمة Start واختر اسم مستخدم إنجليزي بسيط (حروف صغيرة) وكلمة مرور (ملحوظة مهمة: لما تكتب الباسورد مش هيظهر نجوم ولا حروف — ده أمان طبيعي في Linux، اكتب واضغط Enter).',
      'الطريقة الكاملة (لو عاوز واجهة رسومية كاملة): حمّل ملف Ubuntu Desktop LTS (.iso) من الرابط الرسمي، وبعدين في VirtualBox اضغط New وسمّي الجهاز Ubuntu وتابع المعالج لاختيار ملف الـ ISO.',
    ],
    firstUseSteps: [
      {
        title: 'تثبيت Ubuntu بسهولة عبر WSL (لمستخدمي Windows)',
        detail:
          'الأمر ده رسمي من Microsoft: بينزّل بيئة Linux الرسمية جوه Windows من غير ما تحتاج تعيد تقسيم الهارد.',
        command: 'wsl --install',
        whatToLookFor:
          'رسالة تقول إنه تم التثبيت ويطلب إعادة تشغيل الجهاز (Restart). لو ظهر لك خطأ الصلاحيات، تأكد إنك فتحت PowerShell كـ Administrator.',
      },
      {
        title: 'أول تجربة لك جوه شاشة الأوامر (Terminal)',
        detail:
          'بعد ما تفتح Ubuntu (أو تضغط Ctrl+Alt+T جوه Ubuntu Desktop)، اكتب التلات أوامر دول واحد ورا التاني واضغط Enter بعد كل واحد:',
        command: 'whoami\npwd\nls -la',
        whatToLookFor:
          'الأول بيطبع اسم المستخدم بتاعك، التاني بيعرض إنت واقف في أنهي مجلد حاليًا، والتالت بيعرض الملفات المخفية والظاهرة ومعاها صلاحيات كل ملف.',
      },
      {
        title: 'عمل مجلد تدريب منظم وتحديث النظام',
        detail:
          'اعمل مجلد خاص لتجاربك عشان كل شغلك يكون في مكان واحد واضح، وحدّث قائمة البرامج:',
        command: 'mkdir cyber-practice && cd cyber-practice\nsudo apt update',
        whatToLookFor:
          'هتلاقي اسم المجلد بقى ظاهر في السطر قبل علامة $، وأمر apt update هيطلب الباسورد ويعرض سطور Fetch لقوائم التحديثات الرسمية.',
      },
    ],
  },
  {
    id: 'tool-vscode',
    stageId: 1,
    name: 'Visual Studio Code',
    englishSubtitle: 'VS Code Editor',
    categoryLabel: 'محرر كود وملفات سجل',
    officialUrl: 'https://code.visualstudio.com/download',
    osSupport: 'Windows · macOS · Linux',
    license: 'مجاني',
    difficulty: 'مبتدئ',
    relatedModuleId: 11,
    whatIsIt:
      'برنامج زي "الدفتر الذكي" اللي بتكتب فيه أكواد Python وتفتح بيه ملفات الإعدادات وملفات السجل (Logs) الكبيرة بوضوح وألوان تساعدك تفهم السطور بسرعة بدل المفكرة العادية (Notepad).',
    whyItMatters:
      'هيساعدك تكتشف أخطاء الكود قبل ما تشغّله، وفيه شاشة أوامر (Terminal) مدمجة تحت الكود عشان تشغّل برامجك من نفس الشاشة.',
    safetyNote:
      'لما تفتح ملفات كود أو سكربتات غريبة من الإنترنت، اختار دايمًا Restricted Mode عند ظهور رسالة "Do you trust the authors" عشان مفيش إضافة أو كود يشتغل من نفسه.',
    installSteps: [
      'افتح صفحة التحميل الرسمية واضغط على النظام بتاعك (Windows User Installer أو macOS أو Linux).',
      'افتح ملف التثبيت واضغط I accept the agreement ثم Next.',
      'في شاشة Select Additional Tasks، فعّل علامة الصح جنب Add to PATH وجنب Open with Code (ده بيسهل عليك فتح أي مجلد بسرعة).',
      'كمّل التثبيت واضغط Finish لفتح البرنامج.',
      'من الشريط الجانبي اضغط أيقونة المربعات (Extensions)، ابحث عن كلمة Python واختار الإضافة الرسمية من Microsoft واضغط Install.',
    ],
    firstUseSteps: [
      {
        title: 'افتح مجلد التدريب بتاعك',
        detail:
          'من القائمة العلوية اختار File ثم Open Folder، واختار المجلد اللي هتكتب فيه ملفاتك (مثلاً cyber-practice).',
        whatToLookFor:
          'اسم المجلد بيظهر في العمود الشمال (Explorer) وتقدر تعمل منه ملف جديد بأيقونة New File.',
      },
      {
        title: 'افتح الطرفية المدمجة جوه VS Code',
        detail:
          'من القائمة العلوية اختار Terminal ثم New Terminal عشان تكتب أوامر التشغيل في نفس الشاشة وتحت الكود مباشرة.',
        whatToLookFor:
          'لوحة سودة أو زرقاء بتظهر تحت الكود ومؤشر الكتابة جاهز لتنفيذ الأوامر.',
      },
    ],
  },
  {
    id: 'tool-python',
    stageId: 2,
    name: 'Python 3',
    englishSubtitle: 'Official Python Runtime',
    categoryLabel: 'لغة البرمجة للأتمتة الدفاعية',
    officialUrl: 'https://www.python.org/downloads/',
    osSupport: 'Windows · macOS · Linux',
    license: 'مجاني ومفتوح المصدر',
    difficulty: 'مبتدئ',
    relatedModuleId: 11,
    prerequisites: 'موصى به تثبيت VS Code عشان تكتب وتشغل ملفات .py بسهولة.',
    whatIsIt:
      'لغة برمجة سهلة وواضحة قريبة من الإنجليزي العادي. في الأمن السيبراني بنستخدمها نكتب أدوات صغيرة تقرأ آلاف السطور من ملفات السجل (Logs) أو تحسب البصمة الرقمية (SHA-256) للملفات وتوفر علينا ساعات من الشغل اليدوي.',
    whyItMatters:
      'مش لازم تبقى مبرمج محترف عشان تستخدمها — في الوحدة 11 هتفهم إزاي تبني أداة Log Parser وFIM حقيقية بـ Python.',
    safetyNote:
      'ماتشغّلش أي سكريبت Python مجهول جبته من النت قبل ما تقرأ السطور بتاعته أو تشغله جوه الجهاز الوهمي.',
    installSteps: [
      'افتح الموقع الرسمي واضغط على الزرار الأصفر الكبير Download Python 3.x.',
      'خطوة ذهبية على Windows: أول ما تفتح ملف التثبيت، قبل ما تضغط Install Now، لازم تعلّم صح على المربع الصغير تحت اللي اسمه Add python.exe to PATH (لو نسيت الخطوة دي الجهاز مش هيفهم كلمة python).',
      'بعد ما تعلّم المربع، اضغط Install Now واستنى يخلص، وفي الآخر اضغط Close.',
      'ملحوظة لمستخدمي Ubuntu Linux: غالبًا Python 3 متثبتة بالفعل وجاهزة للاستخدام.',
    ],
    firstUseSteps: [
      {
        title: 'تأكد إن Python اتثبتت صح',
        detail:
          'افتح شاشة الأوامر (Command Prompt أو PowerShell على Windows، أو Terminal في Ubuntu)، واكتب الأمر ده:',
        command: 'python --version\n# أو على Linux/Mac:\npython3 --version',
        whatToLookFor:
          'لازم يطبع لك رقم النسخة مثل Python 3.12.x أو أحدث. لو قال "not recognized" يبقى نسيت علامة Add python.exe to PATH وقت التثبيت.',
      },
      {
        title: 'احسب أول بصمة رقمية (SHA-256) لملف حقيقي',
        detail:
          'جوه VS Code اعمل ملف جديد سمّيه hash_check.py، واكتب جواه كود الوحدة 11 أو جرّب الكود السريع ده لفحص ملف:',
        command:
          'python -c "import hashlib; print(hashlib.sha256(b\'cyber-nexus\').hexdigest())"',
        whatToLookFor:
          'هيطبع لك سلسلة طويلة من 64 حرف ورقم (Hex). لو غيرت حرف واحد فقط في الكلمة وعدت الأمر، البصمة كلها بتتغير تمامًا — وده نفس المبدأ اللي بنتأكد بيه إن أي ملف تحميل سليم ومتعدلش.',
      },
    ],
  },
  {
    id: 'tool-cyberchef',
    stageId: 2,
    name: 'CyberChef (GCHQ)',
    englishSubtitle: 'Browser-Based Cyber Swiss Army Knife',
    categoryLabel: 'فك الترميز وتحليل البيانات',
    officialUrl: 'https://gchq.github.io/CyberChef',
    osSupport: 'يعمل مباشرة في المتصفح (أداة حقيقية رسمية)',
    license: 'مجاني ومفتوح المصدر',
    difficulty: 'مبتدئ',
    relatedModuleId: 8,
    whatIsIt:
      'أداة حقيقية رسمية ومشهورة عالميًا طوّرتها وكالة GCHQ البريطانية وفتحتها مجانًا لكل المتخصصين. بتفتح في المتصفح (بدون أي تثبيت) وبتساعدك تفهم النصوص المشفرة أو المرمّزة (زي Base64 أو Hex أو الروابط الغريبة) وتفكها عشان تعرف هي مكتوب فيها إيه.',
    whyItMatters:
      'المخترقين أحيانًا بيخبّوا روابط أو أوامر بصيغ زي Base64 عشان محدش ياخد باله منها بعينه. CyberChef بيخليك ترجعها لنص مقروء بأمان جوه جهازك (المعالجة كلها بتحصل محليًا في متصفحك).',
    safetyNote:
      'الأداة بتعمل محليًا في المتصفح ومش بترفع بياناتك، ومع ذلك متكتبش فيها كلمات مرور حقيقية أو أسرار شركات.',
    installSteps: [
      'مش محتاجة أي تثبيت! افتح الرابط الرسمي مباشرة في المتصفح بتاعك.',
      'لو عاوز تتأكد من الواجهة: العمود الشمال فيه العمليات (Operations)، العمود في النص بتبني فيه الخطوات (Recipe)، واليمين فيه الإدخال (Input) والنتيجة (Output).',
    ],
    firstUseSteps: [
      {
        title: 'جرّب تفك ترميز Base64 حقيقي بنفسك',
        detail:
          'في خانة Input فوق على اليمين اكتب الجملة التجريبية دي: Q3liZXIgTmV4dXMgQWNhZGVteQ==',
        whatToLookFor:
          'النص ده شكله عشوائي لكنه مجرد ترميز (Encoding) مش تشفير سري.',
      },
      {
        title: 'اسحب العملية للوسط وشوف النتيجة',
        detail:
          'في خانة البحث الشمال اكتب From Base64، واسحبها بالماوس وحطها جوه مربع Recipe اللي في النص.',
        whatToLookFor:
          'هتظهر لك النتيجة فورًا في خانة Output تحت: Cyber Nexus Academy — وكده فهمت الفرق العملي بين الترميز اللي أي حد يفكه والتشفير الحقيقي.',
      },
    ],
  },
  {
    id: 'tool-wireshark',
    stageId: 3,
    name: 'Wireshark',
    englishSubtitle: 'Network Protocol Analyzer',
    categoryLabel: 'تحليل حركة الشبكة (Packets)',
    officialUrl: 'https://www.wireshark.org/download.html',
    osSupport: 'Windows · macOS · Linux',
    license: 'مجاني ومفتوح المصدر',
    difficulty: 'متوسط',
    relatedModuleId: 4,
    whatIsIt:
      'Wireshark هو أشهر محلل بروتوكولات شبكة في العالم؛ بيخليك تشوف حزم البيانات (Packets) اللي بتطلع وتدخل من كارت الشبكة لحظة بلحظة وتفهم DNS وHTTP وTLS عمليًا.',
    whyItMatters:
      'في الوحدة 4 هتتعلم أهم Display Filters في Wireshark — لما تفتحه وتشوف بعينك طلب DNS واتصال TCP 3-Way Handshake، الشبكات بتتحول من كلام نظري لمهارة عملية.',
    safetyNote:
      'سجّل وحلّل حركة شبكة جهازك الشخصي أو شبكة تملك تصريحًا صريحًا بمراقبتها فقط. التنصّت على شبكة الآخرين غير قانوني.',
    installSteps: [
      'افتح صفحة التحميل الرسمية واضغط على Windows x64 Installer (أو النسخة المناسبة لنظامك).',
      'أثناء التثبيت، هتظهر خطوة مهمة لمستخدمي Windows بتسألك عن تثبيت مكون اسمه Npcap — سيبه متعلّم صح ووافق على تثبيته (من غير Npcap البرنامج مش هيشوف كارت الشبكة).',
      'أكمل التثبيت بالإعدادات الافتراضية لحد Finish، وبعدين افتح Wireshark.',
    ],
    firstUseSteps: [
      {
        title: 'اختيار كارت الشبكة الشغال',
        detail:
          'أول ما يفتح Wireshark هتشوف قائمة كروت شبكة (زي Wi-Fi أو Ethernet). اللي جنبه رسم بياني متموج بيتحرك ده هو الكارت اللي النت شغال عليه دلوقتي — اضغط عليه مرتين بالماوس.',
        whatToLookFor:
          'هتبدأ تظهر سطور كتير بتنزل بسرعة؛ كل سطر عبارة عن حزمة بيانات (Packet) خرجت أو وصلت لجهازك.',
      },
      {
        title: 'تصفية الدوشة عشان تفهم اللي بيحصل',
        detail:
          'عشان الدوشة متتوهكش، اكتب كلمة dns في شريط الفلتر الأخضر فوق واضغط Enter، وبعدين افتح موقع عادي في المتصفح (مثلًا example.com).',
        command: 'dns',
        whatToLookFor:
          'هتظهر لك سطور بتسأل: "إيه عنوان IP بتاع الموقع ده؟" وبعدها سطر ردّ فيه رقم الـ IP. لو عاوز توقف التسجيل، اضغط المربع الأحمر فوق على الشمال (Stop).',
      },
    ],
  },
  {
    id: 'tool-nmap',
    stageId: 3,
    name: 'Nmap',
    englishSubtitle: 'Network Mapper',
    categoryLabel: 'فحص المنافذ والخدمات المصرح بها',
    officialUrl: 'https://nmap.org/download.html',
    osSupport: 'Windows · macOS · Linux',
    license: 'مجاني ومفتوح المصدر',
    difficulty: 'متوسط',
    relatedModuleId: 5,
    whatIsIt:
      'أداة فحص شبكات مشهورة جدًا بتشتغل من شاشة الأوامر (وبتنزل معاها واجهة رسومية بسيطة اسمها Zenmap على Windows). بتفكر فيها كأنك بتعدّي على أبواب بيتك واحد واحد تشوف إيه الباب المفتوح ومين اللي واقف وراه (الخدمة أو البرنامج).',
    whyItMatters:
      'المسؤول عن الحماية بيستخدم Nmap عشان يكتشف لو فيه منفذ (Port) أو برنامج شغال على جهازه أو سيرفره مش المفروض يكون مفتوح للناس، فيقفله قبل ما حد يستغله.',
    safetyNote:
      'تحذير قانوني صارم: استخدم Nmap على جهازك أنت فقط (127.0.0.1) أو أجهزتك الوهمية في VirtualBox أو أهداف تدريب رسمية مصرح بيها. فحص أي موقع أو شبكة بدون إذن مكتوب مخالف للقانون.',
    installSteps: [
      'افتح صفحة التحميل الرسمية لـ Nmap.',
      'على Windows: نزّل Latest stable release installer (.exe)، وشغّله مع الإعدادات الافتراضية (هيثبّت Nmap و Zenmap، وهيسأل عن Npcap لو مش متثبت من Wireshark).',
      'على Ubuntu Linux: تقدر تثبته مباشرة من الطرفية بالأمر sudo apt install nmap.',
    ],
    firstUseSteps: [
      {
        title: 'أول فحص آمن وقانوني 100% (جهازك أنت فقط)',
        detail:
          'افتح شاشة الأوامر (Terminal أو PowerShell) واكتب الأمر اللي تحت. الرقم 127.0.0.1 معناه دائمًا "جهازي الشخصي نفسه" (localhost).',
        command: 'nmap 127.0.0.1',
        whatToLookFor:
          'هتظهر قائمة بالمنافذ (Ports) المفتوحة على جهازك نفسه فقط وحالتها (open أو closed أو filtered) واسم الخدمة الافتراضي.',
      },
      {
        title: 'فهم النتيجة والتعامل معاها',
        detail:
          'لو ظهر منفذ open، اسأل نفسك: أنا فعلًا محتاج البرنامج ده شغال؟ لو مش محتاجه اقفل البرنامج أو قفله في الجدار الناري (Firewall).',
        whatToLookFor:
          'سطر يوضح عدد الـ Ports التي تم فحصها (مثل Not shown: 998 closed tcp ports) وتقرير واضح يوضح كل باب مفتوح.',
      },
    ],
  },
  {
    id: 'tool-burp',
    stageId: 4,
    name: 'Burp Suite Community Edition',
    englishSubtitle: 'Web Security Testing Proxy',
    categoryLabel: 'فحص أمان تطبيقات الويب',
    officialUrl: 'https://portswigger.net/burp/communitydownload',
    osSupport: 'Windows · macOS · Linux',
    license: 'مجاني (نسخة Community)',
    difficulty: 'متقدم',
    relatedModuleId: 9,
    prerequisites: 'موصى به إنهاء الوحدة 9 الأول عشان تفهم طلب HTTP وOWASP Top 10:2025.',
    whatIsIt:
      'البرنامج ده بيعمل زي "نقطة تفتيش" (Proxy) بتقعد بين المتصفح بتاعك وبين موقع الويب. لما تدوس على أي زرار في موقع تدريبي، Burp Suite بيوقف الطلب ثانية قدام عينك عشان تقرأه وتشوف المتصفح باعت إيه بالظبط من Cookies و Headers وبيانات.',
    whyItMatters:
      'هو الأداة الأساسية في العالم لتعلم أمان الويب (Web Security)، وهتستخدمه جنب دروس منصة PortSwigger المجانية المذكورة تحت.',
    safetyNote:
      'ممنوع تمامًا استخدامه للتلاعب بأي موقع حقيقي لا تملكه أو لا تملك إذنًا مكتوبًا بفحصه. درّب نفسك عليه فقط في مختبرات PortSwigger المجانية أو مواقع التدريب المحلية.',
    installSteps: [
      'افتح صفحة تحميل نسخة Community المجانية من PortSwigger (مش محتاجة تشتري النسخة المدفوعة Pro).',
      'اختار نظام التشغيل بتاعك واضغط Download.',
      'ثبّت البرنامج بالإعدادات الافتراضية وافتحه؛ في الشاشة الأولى اضغط Next ثم Start Burp (اختار Temporary project في النسخة المجانية).',
    ],
    firstUseSteps: [
      {
        title: 'افتح المتصفح المدمج الآمن جوه Burp',
        detail:
          'بدل ما تلخبط إعدادات متصفحك العادي، روح لتبويب Proxy فوق، وبعدين Intercept، واضغط زرار Open Browser.',
        whatToLookFor:
          'هتفتح نافذة متصفح Chromium جديدة مربوطة تلقائيًا بـ Burp Suite.',
      },
      {
        title: 'راقب أول طلب HTTP رايح لموقع تدريبي',
        detail:
          'في تبويب Proxy -> HTTP history هتلاقي كل طلب بيخرج من المتصفح ده بيتسجل كسطر، اضغط على أي سطر عشان تشوف الطلب (Request) على الشمال والرد (Response) على اليمين.',
        whatToLookFor:
          'هتشوف بعينك سطور مثل GET / و Host: و Cookie: و User-Agent: اللي اتعلمتها نظريًا في الوحدة 9.',
      },
    ],
  },
  {
    id: 'tool-autopsy',
    stageId: 4,
    name: 'Autopsy',
    englishSubtitle: 'Digital Forensics Platform',
    categoryLabel: 'التحليل الجنائي الرقمي',
    officialUrl: 'https://www.autopsy.com/download/',
    osSupport: 'Windows (الأسهل) · macOS · Linux',
    license: 'مجاني ومفتوح المصدر',
    difficulty: 'متقدم',
    relatedModuleId: 13,
    prerequisites: 'موصى به قراءة الوحدة 13 لفهم سلسلة الحيازة والبصمة الرقمية الأول.',
    whatIsIt:
      'منصة تحقيق جنائي رقمي حقيقية ومجانية. بتفتح نسخ الأقراص والفلاشات والمجلدات (Disk Images) عشان تحلل الملفات الموجودة والمحذوفة وتعرض لك خط زمني (Timeline) للأحداث من غير ما تغير حرف واحد في الدليل الأصلي.',
    whyItMatters:
      'لو كنت شغال في التحقيق في حوادث الاختراق أو تسريب البيانات، Autopsy بيوريك إزاي المحقق بيرتّب الأدلة ويحسب البصمة الرقمية ويطلع تقرير مهني منظم.',
    safetyNote:
      'دايمًا اشتغل على نسخة (Copy/Image) من الدليل، ومتعدلش أو تمسح ملفات من الوسط الأصلي أثناء التدريب أو التحقيق.',
    installSteps: [
      'افتح صفحة التحميل الرسمية لـ Autopsy.',
      'على Windows: اضغط Download Autopsy (ملف .msi)، وشغّله واضغط Next لحد Install (حجمه كبير شوية لأنه شامل كل أدوات الفحص).',
      'بعد التثبيت افتح البرنامج — ممكن ياخد حوالي دقيقة أول مرة لتهيئة قاعدة البيانات المحلية.',
    ],
    firstUseSteps: [
      {
        title: 'إنشاء أول قضية تدريبية (Case) على مجلد من عندك',
        detail:
          'اضغط New Case، سمّيها TrainingCase-01، واختار مجلد فاضي تحفظ فيه بيانات القضية، واضغط Next ثم Finish.',
        whatToLookFor:
          'بعد إنشاء القضية هتفتح شاشة Add Data Source تلقائيًا.',
      },
      {
        title: 'فحص مجلد صور أو ملفات نصية تجريبية',
        detail:
          'اعمل مجلد تجريبي على سطح المكتب وحط فيه 3 أو 4 ملفات نصية وصور بسيطة، وبعدين اختار Logical Files جوه Autopsy وحدد المجلد ده.',
        whatToLookFor:
          'Autopsy هيقرأ الملفات ويطلعلك في القائمة الشمال البيانات الوصفية (Metadata) وتواريخ الإنشاء والتعديل وتبويب Timeline فوق لمتابعة ترتيب الأحداث.',
      },
    ],
  },
  {
    id: 'tool-kali',
    stageId: 4,
    name: 'Kali Linux',
    englishSubtitle: 'Security Auditing Distribution',
    categoryLabel: 'نظام اختبار أمان متكامل',
    officialUrl: 'https://www.kali.org/get-kali/',
    osSupport: 'VirtualBox / VMware Image (الموصى به)',
    license: 'مجاني ومفتوح المصدر',
    difficulty: 'متقدم',
    relatedModuleId: 2,
    prerequisites: 'مش محتاجه في أول يوم! نزّله فقط بعد ما ترتاح مع Ubuntu والأساسيات جوه VirtualBox.',
    whatIsIt:
      'نسخة متخصصة من Linux متجمّع جواها مئات من أدوات الأمان والفحص (زي Nmap و Wireshark و Burp Suite) جاهزة ومرتّبة في قوائم. ده نظام للعمل المتخصص، ومش بديل عن Ubuntu للمبتدئ.',
    whyItMatters:
      'بدل ما تفضل تثبت عشرات الأدوات المتقدمة واحدة واحدة لما توصل للمرحلة الرابعة، بتشغّل Kali جاهز جوه VirtualBox.',
    safetyNote:
      'دايمًا استخدم نسخة Virtual Machines الجاهزة من الموقع الرسمي (مش تثبيت مكان Windows)، وجرّب أدواته فقط على بيئات تدريب مصرح بيها.',
    installSteps: [
      'افتح صفحة get-kali الرسمية واختار المربع اللي مكتوب عليه Virtual Machines (متختارش Installer image إلا لو فاهم خطوات التثبيت الكاملة).',
      'اضغط على علامة VirtualBox لتحميل النسخة الجاهزة المضغوطة (.7z).',
      'فك الضغط عنها ببرنامج 7-Zip، وبعدين جوه VirtualBox افتح ملف الـ .vbox بالضغط المزدوج عليه.',
      'اضغط Start؛ بيانات الدخول الافتراضية الموثقة رسميًا من Kali هي اسم المستخدم kali وكلمة المرور kali (وغيّرها فورًا أول ما تدخل بأمر passwd).',
    ],
    firstUseSteps: [
      {
        title: 'تغيير كلمة المرور الافتراضية فورًا',
        detail:
          'بعد تسجيل الدخول، افتح الطرفية واكتب أمر تغيير الباسورد وأمر تحديث النظام:',
        command: 'passwd\nsudo apt update',
        whatToLookFor:
          'تأكيد إن كلمة المرور اتغيّرت (password updated successfully) عشان تحمي جهازك الوهمي.',
      },
      {
        title: 'استكشاف قائمة الأدوات من غير تشتت',
        detail:
          'اضغط أيقونة التنين فوق على الشمال وتصفّح الأقسام — هتشوف أدوات اتعلمتها هنا بالفعل زي Wireshark و Nmap و Burp Suite.',
        whatToLookFor:
          'إنك فاهم وظيفة الأداة قبل ما تضغط عليها، مش مجرد تجربة عشوائية.',
      },
    ],
  },
];

export const OFFICIAL_PLATFORMS: OfficialPlatform[] = [
  {
    id: 'plat-overthewire',
    name: 'OverTheWire: Bandit',
    category: 'تدريب Linux حقيقي خطوة بخطوة',
    level: 'مبتدئ',
    url: 'https://overthewire.org/wargames/bandit/',
    costNote: 'مجاني 100% · بدون تسجيل',
    whatIsIt:
      'سلسلة ألغاز حقيقية بتوصّل بيها على سيرفر Linux حقيقي عبر SSH من جهازك، وكل مستوى بيعلمك أمر جديد عشان تطلع باسورد المستوى اللي بعده.',
    howToStart: [
      'افتح الصفحة واقرأ التعليمات في Level 0.',
      'افتح Ubuntu أو Terminal على جهازك واتصل بالسيرفر باستخدام أمر ssh الموجود في الموقع.',
      'لو عطل معاك أمر، اقرأ اسم الأمر المذكور في التلميح وجرّب man مع اسمه.',
    ],
  },
  {
    id: 'plat-tryhackme',
    name: 'TryHackMe',
    category: 'غرف تدريب موجهة ومصرح بها',
    level: 'مبتدئ لمتوسط',
    url: 'https://tryhackme.com',
    costNote: 'يوجد مسارات وغرف مجانية كثيرة',
    whatIsIt:
      'منصة عالمية بتشغل لك أجهزة تدريب حقيقية معزولة وتشرح لك خطوة بخطوة في مسارات زي Pre-Security ومسار SOC Level 1.',
    howToStart: [
      'اعمل حساب مجاني وابدأ بمسار Introduction to Cyber Security.',
      'حل الأسئلة العملية خطوة بخطوة من غير استعجال.',
    ],
  },
  {
    id: 'plat-portswigger',
    name: 'PortSwigger Web Security Academy',
    category: 'أقوى منهج مجاني لأمان الويب',
    level: 'متوسط لمتقدم',
    url: 'https://portswigger.net/web-security',
    costNote: 'مجاني بالكامل',
    whatIsIt:
      'المنهج الرسمي من نفس الشركة اللي عملت Burp Suite — بيشرح ثغرات الويب الحقيقية ومعاه مختبرات سحابية معزولة تطبّق فيها مباشرة.',
    howToStart: [
      'بعد ما تفهم الوحدة 9 وتثبّت Burp Suite، اعمل حساب مجاني وابدأ بقسم Access Control أو SQL Injection.',
      'طبّق كل مختبر جوه الصفحة المخصصة ليه فقط.',
    ],
  },
  {
    id: 'plat-owasp',
    name: 'OWASP Top 10',
    category: 'المرجع العالمي لأشهر ثغرات الويب',
    level: 'كل المستويات',
    url: 'https://owasp.org/www-project-top-ten/',
    costNote: 'مفتوح ومجاني',
    whatIsIt:
      'القايمة الرسمية اللي بتصدرها مؤسسة OWASP العالمية وبتحدد أخطر 10 ثغرات بتضرب تطبيقات الويب في العالم وإزاي تحمي منها.',
    howToStart: [
      'اقرأ عناوين الثغرات العشرة (إصدار 2025 مثل Broken Access Control وSecurity Misconfiguration وSupply Chain) واربط كل واحدة بالوحدة 9.',
    ],
  },
  {
    id: 'plat-nist',
    name: 'NIST Cybersecurity Framework (CSF 2.0)',
    category: 'إطار العمل العالمي لحماية الشركات',
    level: 'كل المستويات',
    url: 'https://www.nist.gov/cybersecurity-framework',
    costNote: 'مرجع رسمي مجاني',
    whatIsIt:
      'الدليل القياسي الرسمي من المعهد الأمريكي NIST اللي الشركات بتبني عليه خطط الحماية بتاعتها في 6 وظائف أساسية: Govern, Identify, Protect, Detect, Respond, Recover.',
    howToStart: [
      'اتعرّف على الوظائف الستة عشان تفهم الصورة الكبيرة لإدارة الأمن السيبراني داخل الشركات.',
    ],
  },
];

export function getToolById(toolId: string): ToolGuide | undefined {
  return TOOL_GUIDES.find((t) => t.id === toolId);
}
