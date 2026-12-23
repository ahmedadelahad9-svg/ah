import type { Module } from '../types/academy';

export const MODULES_ADVANCED: Module[] = [
  {
    id: 11,
    slug: 'python-security-automation',
    title: 'أتمتة الأمن السيبراني بلغة Python',
    englishTitle: 'Python for Security Automation & Log Defense',
    category: 'automation',
    difficulty: 'متقدم',
    isNew: true,
    coverImage: '/src/assets/images/track_python_defense_1797962412782.jpg',
    summary:
      'مهارة أساسية في منهج Google Cybersecurity وroadmap.sh: قراءة السجلات الكبيرة بكفاءة، استخراج عناوين IP بـ Regex، مراقبة سلامة الملفات بـ SHA-256، توليد تقارير JSON/CSV، ومنع Path Traversal.',
    estimatedHours: 5,
    lessons: [
      {
        id: 'm11-l1',
        moduleId: 11,
        order: 1,
        title: 'قراءة ملفات السجل الضخمة (Streaming) باستخدام Python',
        englishSubtitle: 'Log Parsing with Context Managers & Counter',
        durationMinutes: 15,
        summary:
          'إزاي تقرأ ملف سجل حجمه جيجابايتات سطرًا بسطر من غير ما تملأ الرام، وتحسب أكتر الأخطاء والعناوين تكرارًا بـ collections.Counter.',
        explanation: [
          'في شغل SOC والتحقيقات، ملفات السجل (زي auth.log أو access.log) ممكن توصل لعدة جيجابايت. استخدام .read() لتحميل الملف كله في الذاكرة مرة واحدة خطأ بيسبب تجمّد أو Out-Of-Memory. الطريقة الصح في Python هي Streaming: فتح الملف بـ with open(...) as f (اللي بتقفل الملف تلقائيًا حتى لو حصل خطأ) والمشي على الملف سطرًا بسطر عبر for line in f.',
          'مكتبة collections.Counter في المكتبة القياسية بتبني عداد ذكي يجمع تكرارات عناوين IP أو رموز حالة HTTP (زي 401/403/500) ويعطيك الأعلى تكرارًا مباشرة بدالة most_common(n).',
          'عشان السكريبت ماينهارش لو واجه بايت تالف أو حرف غير متوقع داخل سجل مشوه (ممكن مهاجم يتعمد حقنه)، دايمًا مرر encoding="utf-8", errors="replace".',
        ],
        realWorldExample: {
          title: 'تحليل ملف access.log بحجم 1.2GB لكشف فحص مسارات',
          story:
            'بعد تنبيه بارتفاع استهلاك خادم الويب، كتب المحلل سكربت Python يقرأ السجل سطرًا بسطر ويعد الـ IPs اللي تسببت في أخطاء 404. في ثواني كشف مصدر فحص آلي (Scanner) أرسل 18,000 طلب لمسارات مثل /admin و/.env.',
          takeaway:
            'الكفاءة في معالجة السجلات وتفادي أخطاء الترميز بتخلي أدواتك الدفاعية جاهزة للحوادث الحقيقية.',
        },
        terms: [
          {
            term: 'Context Manager (with)',
            meaning: 'بنية في Python تضمن إغلاق الملفات والموارد تلقائيًا حتى عند حدوث خطأ.',
          },
          {
            term: 'Log Streaming',
            meaning: 'قراءة ملف السجل سطرًا بسطر لتقليل استهلاك الذاكرة عند تحليل ملفات ضخمة.',
          },
          {
            term: 'collections.Counter',
            meaning: 'فئة قياسية في Python لعدّ تكرار العناصر واستخراج أكثرها ظهورًا بسرعة.',
          },
          {
            term: 'errors="replace"',
            meaning: 'خيار يمنع انهيار القراءة عند وجود محارف تالفة أو ترميز غير متوقع في السجلات.',
          },
        ],
        codeExample: {
          label: 'سكربت Python دفاعي لقراءة سجل دخول وعدّ أكثر العناوين الفاشلة',
          language: 'python',
          code: `from collections import Counter

failed_ips = Counter()

with open("auth.log", "r", encoding="utf-8", errors="replace") as f:
    for line in f:
        if "Failed password" in line and "from " in line:
            parts = line.split("from ")
            ip = parts[1].split()[0]
            failed_ips[ip] += 1

for ip, count in failed_ips.most_common(5):
    print(f"{ip} -> {count} failed attempts")`,
          explanation:
            'السكربت لا يحمّل الملف كاملًا في الذاكرة، ويعالج السجلات المشوهة بأمان، ويعرض أكبر 5 مصادر للمحاولات الفاشلة.',
        },
        practicalTask: {
          title: 'تعديل السكربت لإصدار تنبيه عتبة (Threshold)',
          steps: [
            'أضف شرط if count >= 5: قبل الطباعة.',
            'غيّر النص المطبوع ليبدأ بـ [ALERT] لتسهيل تمييز الحالات الخطرة.',
          ],
          expectedOutcome:
            'هتبني أول أداة تنبيه أمني تلقائية من الصفر بـ Python.',
        },
        reviewPoints: [
          'تجنب f.read() على ملفات السجل الكبيرة واستخدم التكرار سطرًا بسطر.',
          'استخدم with open(...) دائمًا لإدارة الملفات بأمان.',
          'errors="replace" يحميك من تعطل السكربت بسبب بايتات غير صالحة.',
        ],
      },
      {
        id: 'm11-l2',
        moduleId: 11,
        order: 2,
        title: 'استخراج مؤشرات الاختراق (IoCs) باستخدام Regex',
        englishSubtitle: 'Regular Expressions (re) & IPv4 Validation',
        durationMinutes: 15,
        summary:
          'إزاي تكتب أنماط Regex دقيقة تستخرج عناوين IP والنطاقات وHash قيم SHA-256 من نصوص وتقارير غير منظمة.',
        explanation: [
          'أوقات كتير مؤشرات الاختراق (IoCs) بتكون مدفونة جوه سطور سجلات مختلفة الأشكال أو جوه تقرير نصي. هنا بتيجي وحدة re (Regular Expressions) في Python عشان تلتقط الأنماط الثابتة بدقة بدل الاعتماد على .split() الهشة.',
          'أهم قاعدة أمنية عند التعامل مع Regex: تأكد من صحة القيمة بعد التقاطها! مثلًا نمط أرقام IP ممكن يلتقط 999.999.999.999 وده مش IP صالح أبدًا. الحل السليم هو التحقق من كل عنوان عبر وحدة ipaddress.ip_address() القياسية.',
          'تجنب كتابة أنماط Regex معقدة ومتداخلة (Nested Quantifiers) على مدخلات غير موثوقة عشان متقعش في ثغرة ReDoS (Regular Expression Denial of Service) اللي بتخلي المعالج يعلق.',
        ],
        realWorldExample: {
          title: 'تجميع IoCs من تقرير حادثة في ثوانٍ',
          story:
            'وصل لفريق SOC بلاغ نصي طويل فيه عشرات السطور من أجهزة مختلفة. عبر سكربت Python بيستخدم re + ipaddress، تم استخراج كل عناوين IPv4 الصالحة وقيم SHA-256 (64 حرفًا سداسيًا عشريًا) وتحويلها لقائمة حظر فورية على Firewall.',
          takeaway:
            'دمج Regex مع تحقق قياسي (ipaddress) يرفع دقة الأدوات الدفاعية ويمنع False Positives.',
        },
        terms: [
          {
            term: 'Regex (re)',
            meaning: 'التعبيرات القياسية للبحث عن أنماط نصية محددة واستخراجها من النصوص والسجلات.',
          },
          {
            term: 'ipaddress module',
            meaning: 'وحدة قياسية في Python للتحقق من صحة عناوين IPv4/IPv6 وتصنيفها (عام/خاص).',
          },
          {
            term: 'SHA-256 Pattern',
            meaning: 'سلسلة من 64 محرفًا ست عشريًا (0-9 وa-f) تمثل بصمة ملف موثوقة.',
          },
          {
            term: 'ReDoS',
            meaning: 'هجوم حجب خدمة يبطئ التطبيق بسبب تعبير قياسي معقد يستغرق وقتًا أسيًا.',
          },
        ],
        codeExample: {
          label: 'استخراج IPv4 صالحة فقط + بصمات SHA-256 باستخدام re وipaddress',
          language: 'python',
          code: `import ipaddress
import re

IP_RE = re.compile(r"\\b(?:\\d{1,3}\\.){3}\\d{1,3}\\b")
SHA256_RE = re.compile(r"\\b[a-fA-F0-9]{64}\\b")

def extract_iocs(text: str) -> dict:
    valid_ips = set()
    for candidate in IP_RE.findall(text):
        try:
            ip_obj = ipaddress.ip_address(candidate)
            if not ip_obj.is_private:
                valid_ips.add(str(ip_obj))
        except ValueError:
            continue
    hashes = set(SHA256_RE.findall(text))
    return {"public_ips": sorted(valid_ips), "sha256": sorted(hashes)}`,
          explanation:
            'لاحظ استبعاد العناوين الداخلية (is_private) ورفض القيم الخاطئة بفضل ipaddress.ip_address.',
        },
        practicalTask: {
          title: 'اختبار دالة extract_iocs على نص مختلط',
          steps: [
            'مرر نصًا يحتوي على 192.168.1.5 (خاص) و999.1.1.1 (غير صالح) و203.0.113.10 (عام).',
            'تحقق إن المخرجات تضم 203.0.113.10 فقط بدون الخطأين.',
          ],
          expectedOutcome:
            'هتتعلم تكتب أدوات تحليل موثوقة مش بس بتشتغل على أمثلة مثالية.',
        },
        reviewPoints: [
          'Regex يستخرج المرشح؛ والتحقق المنطقي (ipaddress) يؤكد صلاحيته.',
          'بصمة SHA-256 دائمًا 64 حرفًا سداسيًا عشريًا.',
          'احذر من ReDoS بتبسيط أنماط البحث على المدخلات القادمة من المستخدم.',
        ],
      },
      {
        id: 'm11-l3',
        moduleId: 11,
        order: 3,
        title: 'مراقبة سلامة الملفات (FIM) ببصمة SHA-256 وتقارير JSON/CSV',
        englishSubtitle: 'File Integrity Monitoring & Structured Alert Reports',
        durationMinutes: 15,
        summary:
          'إزاي تبني أداة File Integrity Monitoring حقيقية تقرأ الملفات الثنائية بأجزاء (Chunks) وتصدّر تقارير منظمة.',
        explanation: [
          'أنظمة File Integrity Monitoring (FIM) بتقارن البصمة الحالية (SHA-256) للملفات الحساسة زي /etc/passwd أو ملفات الموقع مع بصمة أساسية (Baseline) محفوظة مسبقًا. أي تغيير ولو في حرف واحد يطلق تنبيهًا فوريًا.',
          'عند حساب Hash لأي ملف في Python لازم نفتحه بالوضع الثنائي "rb" (Read Binary) ونقرأه على أجزاء ثابتة (Chunks مثل 65536 بايت / 64KB) عشان الأداة تشتغل بنفس الكفاءة سواء الملف حجمه 1KB أو 20GB.',
          'لربط الأداة الدفاعية بأنظمة تانية (زي SIEM أو لوحات متابعة)، بنحفظ النتيجة بصيغة قياسية منظمة زي JSON (عبر json.dump) أو CSV (عبر وحدة csv) مع طابع زمني بتوقيت UTC.',
        ],
        realWorldExample: {
          title: 'رصد حقن Web Shell داخل مجلد موقع خلال دقيقة',
          story:
            'أداة FIM مكتوبة بـ Python بتعمل مسح دوري لمجلد /var/www وتقارنه بملف baseline.json. فور رفع مهاجم ملف helper.php جديد أو تعديل index.php، التقطت الأداة اختلاف الـ SHA-256 وولدت تقرير JSON للتصعيد الفوري.',
          takeaway:
            'ملف baseline.json نفسه لازم يُحفظ في مكان للقراءة فقط أو خارج السيرفر عشان المهاجم ميعدلوش.',
        },
        terms: [
          {
            term: 'FIM',
            meaning: 'مراقبة سلامة الملفات: كشف أي تعديل أو إضافة أو حذف غير مصرح به بمقارنة البصمات.',
          },
          {
            term: 'Binary Mode ("rb")',
            meaning: 'فتح الملف كبايتات خام لضمان دقة حساب Hash لكل أنواع الملفات والصور والبرامج.',
          },
          {
            term: 'Chunked Hashing',
            meaning: 'قراءة الملف على دفعات ثابتة (مثل 64KB) لحساب SHA-256 دون استهلاك الذاكرة.',
          },
          {
            term: 'Baseline',
            meaning: 'لقطة مرجعية موثقة للحالة السليمة للنظام أو الملفات للمقارنة بها لاحقًا.',
          },
        ],
        codeExample: {
          label: 'دالة حساب SHA-256 على دفعات + تصدير تقرير JSON بتوقيت UTC',
          language: 'python',
          code: `import hashlib
import json
from datetime import datetime, timezone
from pathlib import Path

def sha256_file(path: Path, chunk_size: int = 65536) -> str:
    digest = hashlib.sha256()
    with path.open("rb") as f:
        while chunk := f.read(chunk_size):
            digest.update(chunk)
    return digest.hexdigest()

def save_report(entries: list[dict], out_path: Path) -> None:
    payload = {
        "generated_at_utc": datetime.now(timezone.utc).isoformat(),
        "files_checked": len(entries),
        "results": entries,
    }
    with out_path.open("w", encoding="utf-8") as f:
        json.dump(payload, f, indent=2, ensure_ascii=False)`,
          explanation:
            'التوقيت الموحد UTC في التقارير الأمنية يمنع أي التباس عند دمج سجلات من دول ومناطق زمنية مختلفة.',
        },
        practicalTask: {
          title: 'تجربة حساب ومقارنة بصمة ملف على جهازك',
          steps: [
            'أنشئ ملف config_test.txt واحسب SHA-256 باستخدام الدالة السابقة.',
            'احفظ البصمة، أضف مسافة واحدة داخل الملف، وأعد الحساب.',
            'تأكد إن البصمتين مختلفتان تمامًا رغم أن التغيير مسافة فقط.',
          ],
          expectedOutcome:
            'هتبني أداة FIM عملية تقدر تطورها وتضيفها لمعرض أعمالك (Portfolio).',
        },
        reviewPoints: [
          'استخدم "rb" والقراءة بـ Chunks لحساب Hash لأي ملف بدقة وأمان.',
          'وحّد التوقيت في كل التقارير الأمنية إلى UTC.',
          'احتفظ بـ Baseline خارج النظام المراقَب حتى لا يتم التلاعب به.',
        ],
      },
      {
        id: 'm11-l4',
        moduleId: 11,
        order: 4,
        title: 'تأمين أدوات Python ضد Path Traversal والأخطاء غير الآمنة',
        englishSubtitle: 'Input Validation, Path Traversal Prevention & Safe Subprocess',
        durationMinutes: 14,
        summary:
          'إزاي تضمن إن السكربت الدفاعي بتاعك نفسه مفهوش ثغرات تدي المهاجم صلاحية قراءة ملفات خارج المجلد المحدد أو تنفيذ أوامر.',
        explanation: [
          'أدوات الأمان نفسها أحيانًا بتكون فيها ثغرات! أخطر ثغرتين في سكربتات Python هما Path Traversal (لو الأداة بتاخد اسم ملف من المستخدم مثل ../../etc/shadow فتخرج بره مجلد العمل وتقرأ ملفات نظام حساسة) وOS Command Injection (استخدام os.system أو subprocess(..., shell=True) مع نص قادم من المستخدم).',
          'لمنع Path Traversal استخدم pathlib.Path.resolve() واتأكد باستخدام .is_relative_to(base_dir) إن المسار النهائي الحقيقي (حتى بعد فك الروابط الرمزية Symlinks و..) ما زال داخل المجلد المسموح فقط.',
          'ولتنفيذ أوامر نظام بأمان لما تضطر، تجنب shell=True تمامًا ومرر الأمر كقائمة معاملات subprocess.run(["sha256sum", str(safe_path)], shell=False, check=True). وكمان استخدم معالجة أخطاء نظيفة متعرضش تفاصيل مسارات النظام للمستخدم.',
        ],
        realWorldExample: {
          title: 'إيقاف محاولة قراءة /etc/passwd عبر أداة عرض تقارير',
          story:
            'أداة داخلية لتحميل تقارير الأمان استلمت اسم ملف ?file=../../../etc/passwd. بمجرد إضافة فحص resolve().is_relative_to(REPORTS_DIR) تم رفض الطلب وتسجيل تنبيه محاولة اختراق في السجل.',
          takeaway:
            'المتحقق الجيد يكتب أدواته بنفس صرامة الأمان التي يطلبها من الآخرين.',
        },
        terms: [
          {
            term: 'Path Traversal',
            meaning: 'ثغرة تسمح للمهاجم بالخروج من المجلد المسموح باستخدام تسلسلات مثل ../ للوصول لملفات حساسة.',
          },
          {
            term: 'resolve() / is_relative_to()',
            meaning: 'دالتان في pathlib للتأكد من أن المسار النهائي الفعلي يقع داخل المجلد المسموح به.',
          },
          {
            term: 'shell=False',
            meaning: 'خيار آمن في subprocess يمنع تفسير المحارف الخاصة كأوامر إضافية (يوقف Command Injection).',
          },
          {
            term: 'Safe Error Handling',
            meaning: 'تسجيل تفاصيل الخطأ داخليًا وإظهار رسالة عامة للمستخدم دون كشف مسارات أو أسرار.',
          },
        ],
        codeExample: {
          label: 'التحقق الآمن من المسار + منع حقن الأوامر في Python',
          language: 'python',
          code: `from pathlib import Path
import subprocess

BASE_DIR = Path("/var/cyber-reports").resolve()

def resolve_safe_report(user_filename: str) -> Path:
    candidate = (BASE_DIR / user_filename).resolve()
    if not candidate.is_relative_to(BASE_DIR):
        raise ValueError("Invalid path outside allowed directory")
    return candidate

def safe_line_count(path: Path) -> str:
    result = subprocess.run(
        ["wc", "-l", str(path)],
        shell=False,
        check=True,
        capture_output=True,
        text=True,
    )
    return result.stdout.strip()`,
          explanation:
            'الدالة الأولى بتقفل Path Traversal، والتانية بتقفل Command Injection عن طريق قائمة معاملات وshell=False.',
        },
        practicalTask: {
          title: 'اختبار حماية Path Traversal',
          steps: [
            'تتبع ما يحدث عند تمرير "../../etc/passwd" لدالة resolve_safe_report.',
            'وضح ليه فحص if "../" in name لوحده أضعف من استخدام resolve().is_relative_to().',
          ],
          expectedOutcome:
            'هتكتب سكربتات Python بمستوى مهندس أمان محترف.',
        },
        reviewPoints: [
          'استخدم pathlib.Path.resolve().is_relative_to(BASE_DIR) لمنع Path Traversal.',
          'ممنوع استخدام shell=True أو os.system مع مدخلات مستخدم.',
          'الأداة الدفاعية لا يجب أن تمنح المهاجم ثغرة جديدة.',
        ],
      },
    ],
    quiz: [
      {
        id: 'm11-q1',
        question: 'ما هو أفضل أسلوب في Python لقراءة ملف سجل حجمه 2GB دون استنزاف الذاكرة العشوائية RAM؟',
        options: [
          'استخدام f.read() لتحميل الملف كاملًا دفعة واحدة',
          'استخدام with open(...) والتكرار سطرًا بسطر عبر for line in f',
          'تحويل الملف إلى Base64 أولًا',
          'طباعة الملف باستخدام eval()',
        ],
        correctIndex: 1,
        explanation: 'القراءة سطرًا بسطر (Streaming) تعالج سطرًا واحدًا في كل لحظة فلا تستنزف الذاكرة.',
      },
      {
        id: 'm11-q2',
        question: 'أي وضع فتح ملف يجب استخدامه عند حساب بصمة SHA-256 لملف تنفيذي أو صورة في Python؟',
        options: ['"w"', '"r"', '"rb"', '"a"'],
        correctIndex: 2,
        explanation: 'الوضع الثنائي "rb" يقرأ البايتات الخام كما هي دون تعديل ترميز أو نهايات الأسطر.',
      },
      {
        id: 'm11-q3',
        question: 'أي إجراء يمنع ثغرة Command Injection عند تشغيل أمر خارجي داخل Python عبر subprocess؟',
        options: [
          'استخدام shell=True دائمًا',
          'استخدام os.system مع f-strings',
          'تمرير الأمر ومعاملاته كقائمة مع shell=False',
          'إضافة تعليق # safe فوق السطر',
        ],
        correctIndex: 2,
        explanation: 'تمرير قائمة معاملات مع shell=False يمنع مفسر الأوامر من تنفيذ أي رموز حقن إضافية.',
      },
    ],
  },
  {
    id: 12,
    slug: 'soc-siem-soar-edr',
    title: 'مركز العمليات الأمنية (SOC) ومنصات SIEM وEDR',
    englishTitle: 'Security Operations: SOC, SIEM, SOAR & EDR (SY0-701 4.0)',
    category: 'defense',
    difficulty: 'متقدم',
    summary:
      'أكبر نطاق وزنًا في CompTIA Security+ (28%) ووظيفة البداية الأشهر في العالم: مهام SOC Tier 1/2/3، ربط السجلات بـ SIEM، أتمتة SOAR، رصد EDR، ومطاردة التهديدات.',
    estimatedHours: 4,
    lessons: [
      {
        id: 'm12-l1',
        moduleId: 12,
        order: 1,
        title: 'آلية عمل مركز SOC وتدفق التقييم (Triage)',
        englishSubtitle: 'SOC Tiers, Alert Triage & Playbooks',
        durationMinutes: 15,
        summary:
          'إزاي فريق الدفاع بيشتغل 24/7، الفرق بين Tier 1 وTier 2 وTier 3، وإزاي تصنف التنبيهات بدقة وتتجنب Alert Fatigue.',
        explanation: [
          'مركز العمليات الأمنية (SOC) هو الفريق المسؤول عن المراقبة المستمرة واكتشاف الحوادث والاستجابة ليها. بيتقسم غالبًا لتلات مستويات: Tier 1 (مراقبة التنبيهات، التحقق الأولي Triage، استبعاد False Positives، وتصعيد الحوادث الحقيقية)، Tier 2 (تحقيق معمّق، تحليل السجلات وPCAP وEndpoints، وعزل الأجهزة المصابة)، وTier 3 (Threat Hunting الاستباقي، تحليل البرمجيات الخبيثة المتقدمة، وبناء قواعد رصد جديدة).',
          'لما يوصلك Alert، بتمشي على خطوات Triage منظمة مكتوبة في Playbook: (1) هل ده True Positive (هجوم فعلي) أم False Positive (إنذار كاذب)؟ (2) ما الأصول المتأثرة (Host/User/IP)؟ (3) إيه مدى الخطورة (Severity: Low/Medium/High/Critical)؟ (4) هل الحدث مستمر ويحتاج عزل فوري أم تصعيد؟',
          'ظاهرة Alert Fatigue (إرهاق التنبيهات) بتحصل لما توصل مئات الإنذارات الكاذبة يوميًا فيقل تركيز المحللين وممكن يفوّتوا حادثة حقيقية. الحل هو تحسين القواعد (Rule Tuning) باستمرار.',
        ],
        realWorldExample: {
          title: 'فرز تنبيه "Impossible Travel" في SOC Tier 1',
          story:
            'ظهر تنبيه إن موظف سجل دخول من القاهرة وبعدها بـ 10 دقايق من أمستردام. محلل Tier 1 فحص سجل الـ VPN وتأكد إنه مش عنوان VPN الشركة، وتواصل مع الموظف فاكتشف تصيدًا، فصعّد الحادثة فورًا لـ Tier 2 لإغلاق الجلسات وإعادة تعيين كلمة المرور.',
          takeaway:
            'التحقق السريع من السياق (Context) قبل الحكم على التنبيه هو جوهر عمل محلل SOC الناجح.',
        },
        terms: [
          {
            term: 'SOC Triage',
            meaning: 'الفرز الأولي للتنبيهات للتحقق من صحتها وترتيب خطورتها وتحديد خطوة الاستجابة.',
          },
          {
            term: 'Playbook',
            meaning: 'دليل إجراءات خطوة بخطوة يحدد كيفية التعامل مع نوع محدد من الحوادث الأمنية.',
          },
          {
            term: 'Alert Fatigue',
            meaning: 'تراجع دقة الفريق بسبب كثرة الإنذارات الكاذبة غير المضبوطة.',
          },
          {
            term: 'MTTD / MTTR',
            meaning: 'MTTD متوسط زمن اكتشاف الحادثة، وMTTR متوسط زمن الاستجابة وإصلاحها.',
          },
        ],
        practicalTask: {
          title: 'كتابة خطوات Triage لتنبيه محاولات دخول متكررة',
          steps: [
            'تخيل وصلك تنبيه: 120 محاولة دخول فاشلة متبوعة بنجاح لحساب مدير.',
            'اكتب 4 أسئلة تحقق هتجاوب عليها خلال أول 10 دقايق.',
            'حدد القرار: متى تعتبره True Positive وتطلب عزل الحساب فورًا؟',
          ],
          expectedOutcome:
            'هتكون جاهز عمليًا لأشهر سؤال في مقابلات عمل Junior SOC Analyst.',
        },
        reviewPoints: [
          'True Positive يعني إنذار لهجوم حقيقي؛ False Positive يعني إنذار كاذب لنشاط سليم.',
          'مقاييس نجاح SOC تشمل تقليل MTTD وMTTR.',
          'العمل بالـ Playbook يضمن سرعة واتساق الاستجابة حتى تحت الضغط.',
        ],
      },
      {
        id: 'm12-l2',
        moduleId: 12,
        order: 2,
        title: 'منصات SIEM (Splunk / Chronicle) وأتمتة SOAR',
        englishSubtitle: 'Log Aggregation, Correlation Rules & SOAR Automation',
        durationMinutes: 15,
        summary:
          'إزاي نظام SIEM بيجمع ملايين السجلات في مكان واحد ويربطها، وإزاي SOAR بيوفر وقت المحللين بالاستجابة الآلية.',
        explanation: [
          'من غير SIEM (Security Information and Event Management)، المحلل هيضطر يفتح كل Firewall وسيرفر وجهاز لوحده. منصة SIEM (مثل Splunk أو Microsoft Sentinel أو Google SecOps/Chronicle أو Elastic) بتعمل 4 وظائف: Log Aggregation (جمع السجلات من كل المصادر)، Normalization (توحيد تنسيقها وحقولها)، Correlation (ربط حدث على Firewall بحدث على Windows وDNS لكشف الهجوم الكامل)، وAlerting & Dashboards.',
          'تطوير القواعد في SIEM يعتمد على لغة بحث مثل SPL (Splunk) أو KQL (Sentinel): بتكتب استعلام يشوف الأنماط الخطرة عبر فترة زمنية (مثال: أكتر من 10 محاولات فاشلة ثم نجاح من نفس الـ IP خلال 5 دقايق).',
          'أما SOAR (Security Orchestration, Automation, and Response) فبيشتغل فوق SIEM عشان ينفذ المهام المتكررة تلقائيًا عبر Playbooks برمجية: مثلًا لو وصل تنبيه تصيد، SOAR يستخرج الرابط، يفحصه في Threat Intelligence، يحظره على Firewall، ويفتح تذكرة للمحلل في ثوانٍ.',
        ],
        realWorldExample: {
          title: 'كشف هجوم متكامل بربط 3 مصادر في SIEM',
          story:
            'سجل البريد رصد مرفق PDF مشبوه، وسجل Windows رصد Event ID 4688 (تشغيل PowerShell مخفي)، وسجل DNS رصد استعلام لنطاق جديد عمره يوم. لوحده كل سجل ممكن يعدي، لكن قاعدة Correlation في SIEM ربطت التلاتة على نفس الجهاز خلال 3 دقايق وأطلقت تنبيه High.',
          takeaway:
            'قيمة SIEM الحقيقية في الربط (Correlation) وتقليل ضوضاء السجلات الخام.',
        },
        terms: [
          {
            term: 'SIEM',
            meaning: 'منصة مركزية لجمع وتوحيد وربط سجلات الأمان وإطلاق التنبيهات في الوقت الفعلي.',
          },
          {
            term: 'Log Normalization',
            meaning: 'تحويل صيغ السجلات المختلفة إلى حقول موحدة (مثل src_ip وtimestamp) لتسهيل البحث والربط.',
          },
          {
            term: 'Correlation Rule',
            meaning: 'قاعدة منطقية تربط عدة أحداث متتابعة أو متزامنة لاكتشاف هجوم معقد.',
          },
          {
            term: 'SOAR',
            meaning: 'أتمتة إجراءات الاستجابة المتكررة والربط بين أدوات الأمان المختلفة لتقليل وقت المعالجة.',
          },
        ],
        codeExample: {
          label: 'مثال قاعدة بحث SIEM (أسلوب SPL) لكشف Brute Force ثم دخول ناجح',
          language: 'text',
          code: `index=windows (EventCode=4625 OR EventCode=4624)
| stats count(eval(EventCode=4625)) as failed,
        count(eval(EventCode=4624)) as success
  by src_ip, user
| where failed >= 10 AND success >= 1`,
          explanation:
            'القاعدة دي بترصد بالظبط السيناريو اللي بيقلق أي فريق دفاع: محاولات فاشلة كتير يتبعها نجاح دخول من نفس المصدر.',
        },
        practicalTask: {
          title: 'تصميم قاعدة Correlation من 3 شروط',
          steps: [
            'اختر هجومًا: مثل Ransomware أو Password Spraying أو تسريب بيانات.',
            'حدد مصدرين مختلفين للسجلات (مثل Firewall + Endpoint أو VPN + AD).',
            'اكتب شرط الربط والنافذة الزمنية (مثلاً خلال 10 دقائق).',
          ],
          expectedOutcome:
            'هتفهم المنطق الهندسي وراء قواعد الكشف (Detection Engineering).',
        },
        reviewPoints: [
          'أول خطوة لضمان نجاح SIEM هي توحيد الوقت (NTP / UTC) على جميع الأجهزة.',
          'SIEM يجمع ويربط وينبّه؛ SOAR يؤتمت وينفذ خطوات الاستجابة.',
          'تجنب جمع سجلات غير مفيدة بلا هدف لتفادي ارتفاع التكلفة والضوضاء.',
        ],
      },
      {
        id: 'm12-l3',
        moduleId: 12,
        order: 3,
        title: 'حماية الطرفيات EDR/XDR وUEBA ومطاردة التهديدات',
        englishSubtitle: 'EDR vs Antivirus, UEBA & Threat Hunting',
        durationMinutes: 14,
        summary:
          'ليه مضاد الفيروسات التقليدي مبقاش يكفي ضد المهاجمين الحديثين، وإزاي EDR وThreat Hunting بيصطادوا الاختراقات الصامتة.',
        explanation: [
          'مضاد الفيروسات التقليدي (Legacy AV) يعتمد بشكل أساسي على توقيعات ملفات معروفة (Signatures)، فمبيكتشفش هجمات Fileless Malware اللي بتشتغل في الذاكرة عبر PowerShell أو أدوات النظام الشرعية (Living-off-the-Land / LOLBins). هنا ظهر EDR (Endpoint Detection and Response) اللي بيسجل سلوك العمليات واتصالاتها ويسمح للمحلل بعزل الجهاز عن الشبكة بضغطة واحدة (Network Isolation) أو إيقاف عملية مشبوهة عن بُعد.',
          'أما XDR (Extended Detection and Response) فيوسع الرؤية لتشمل الشبكة والبريد والسحابة معًا بجانب الطرفيات. وUEBA (User and Entity Behavior Analytics) بيستخدم نماذج سلوكية لبناء Baseline لكل مستخدم وجهاز والتنبيه للانحرافات غير الطبيعية (زي مهندس بيحاول ينسخ 50GB من قاعدة بيانات الساعة 3 الفجر).',
          'أعلى مستوى دفاعي هو Threat Hunting: محللون بيبدأوا من فرضية استباقية (مثال: "لو مهاجم استخدم scheduled task للاستمرارية، هيسيب أثر إيه؟") ويفتشوا في السجلات بحثًا عن تهديدات مرت بصمت بدون إطلاق تنبيه.',
        ],
        realWorldExample: {
          title: 'إيقاف هجوم Fileless عبر سلوك EDR',
          story:
            'موظف فتح مستند Office فبدأ برنامج Word بتشغيل cmd.exe ثم PowerShell اللي حاول تحميل سكربت من الإنترنت. مفيش ملف فيروس اتحفظ على القرص، لكن EDR رصد تسلسل العمليات غير الطبيعي (Word → PowerShell) وأوقفه وعزل الجهاز فورًا.',
          takeaway:
            'مراقبة سلوك العمليات الأب والابن (Parent-Child Process Tree) بتكشف الهجمات اللي بتتفادى مضادات الفيروسات.',
        },
        terms: [
          {
            term: 'EDR',
            meaning: 'كشف واستجابة على الأجهزة الطرفية يراقب سلوك العمليات ويتيح العزل الفوري عن بُعد.',
          },
          {
            term: 'XDR',
            meaning: 'توسيع قدرات EDR لدمج بيانات الطرفيات والشبكة والبريد والسحابة في رؤية واحدة.',
          },
          {
            term: 'UEBA',
            meaning: 'تحليل سلوك المستخدمين والأجهزة لاكتشاف الانحرافات عن النمط الطبيعي (مثل التهديد الداخلي).',
          },
          {
            term: 'Threat Hunting',
            meaning: 'بحث استباقي منظم داخل السجلات عن تهديدات متخفية لم تُطلق تنبيهات تلقائية.',
          },
        ],
        practicalTask: {
          title: 'صياغة فرضية Threat Hunting واحدة',
          steps: [
            'تخيل سلوكًا مريبًا (مثل winword.exe يشغّل powershell.exe).',
            'حدد أنهي مصدر بيانات هتبحث فيه (Sysmon / EDR / Event ID 4688).',
            'اكتب العلامة اللي لو شوفتها تبدأ تحقيقًا فورًا.',
          ],
          expectedOutcome:
            'هتنتقل من عقلية "انتظار التنبيه" لعقلية الصيد الدفاعي الاستباقي.',
        },
        reviewPoints: [
          'EDR يتفوق على AV التقليدي في كشف هجمات Fileless وLOLBins.',
          'UEBA فعال جدًا لرصد Insider Threats والحسابات المخترقة.',
          'تسلسل winword.exe → cmd.exe / powershell.exe من أشهر إشارات الخطر.',
        ],
      },
    ],
    quiz: [
      {
        id: 'm12-q1',
        question: 'ما هو الدور الأساسي لمنصة SOAR عند تكاملها مع SIEM؟',
        options: [
          'إلغاء الحاجة لوجود أي سجلات',
          'أتمتة إجراءات الاستجابة المتكررة والربط بين أدوات الأمان عبر Playbooks',
          'استبدال تشفير HTTPS على المتصفحات',
          'تغيير كلمات مرور المستخدمين يدويًا كل ساعة',
        ],
        correctIndex: 1,
        explanation: 'SOAR تختص بأتمتة وتنسيق خطوات الاستجابة (مثل فحص الـ IP وحظره وفتح تذكرة) لتسريع وقت المعالجة.',
      },
      {
        id: 'm12-q2',
        question: 'لماذا يُعد EDR أقوى من مضاد الفيروسات التقليدي (Legacy AV) ضد هجمات Fileless؟',
        options: [
          'لأنه يمنع الاتصال بالإنترنت تمامًا',
          'لأنه يراقب سلوك العمليات وتسلسلها ويتيح العزل الفوري بدل الاعتماد على توقيع الملف فقط',
          'لأنه لا يحتاج لأي موارد على الجهاز',
          'لأنه يعمل فقط على أجهزة الشبكة',
        ],
        correctIndex: 1,
        explanation: 'الهجمات من نوع Fileless لا تترك ملفًا ضارًا تقليديًا، لذا يلزم مراقبة سلوك العمليات نفسها عبر EDR.',
      },
      {
        id: 'm12-q3',
        question: 'ما المصطلح الذي يصف إنذارًا أمنيًا أطلقه نظام الرصد بسبب نشاط عمل طبيعي ومشروع؟',
        options: ['True Positive', 'False Negative', 'False Positive', 'Zero-Day'],
        correctIndex: 2,
        explanation: 'False Positive يعني إنذارًا كاذبًا؛ وكثرته تسبب ظاهرة Alert Fatigue.',
      },
    ],
  },
  {
    id: 13,
    slug: 'incident-response-digital-forensics',
    title: 'الاستجابة للحوادث والتحليل الجنائي الرقمي (IR & DFIR)',
    englishTitle: 'Incident Response Lifecycle & Digital Forensics',
    category: 'forensics',
    difficulty: 'متقدم',
    isNew: true,
    coverImage: '/src/assets/images/track_digital_forensics_1797962414337.jpg',
    summary:
      'المنهج الكامل للاستجابة للحوادث (NIST/SANS) والتحليل الجنائي الرقمي: المراحل الست للاستجابة، ترتيب التطاير Order of Volatility، حفظ الأدلة وChain of Custody، بناء الخط الزمني UTC بـ Autopsy، وكتابة التقرير المهني.',
    estimatedHours: 5,
    lessons: [
      {
        id: 'm13-l1',
        moduleId: 13,
        order: 1,
        title: 'مراحل الاستجابة للحوادث (Incident Response Lifecycle)',
        englishSubtitle: 'The 6-Phase IR Lifecycle (NIST / SANS)',
        durationMinutes: 15,
        summary:
          'إزاي تتصرف بهدوء ومنهجية وقت اختراق حقيقي بدل القرارات العشوائية اللي بتضيع الأدلة وتزود الخسارة.',
        explanation: [
          'وقت الأزمة، الارتجال بيضيّع الأدلة. الإطار القياسي العالمي (SANS / NIST) للاستجابة للحوادث بيتكون من 6 مراحل مترابطة: (1) Preparation (الاستعداد: خطة مكتوبة، أدوات جاهزة، نسخ احتياطية مجرّبة، وقوائم تواصل قبل ما تحصل أي حادثة)، (2) Identification / Detection & Analysis (الكشف والتحليل: تأكيد وقوع حادثة وتحديد نطاقها)، (3) Containment (الاحتواء: عزل الجهاز المصاب عن الشبكة فورًا لمنع الانتشار مع إبقائه يعمل لحفظ الذاكرة المؤقتة إن أمكن).',
          'بعد الاحتواء بتيجي: (4) Eradication (الاستئصال: إزالة البرمجية الخبيثة، قفل الثغرة الجذرية، وحذف الحسابات المزروعة)، (5) Recovery (الاستعادة: إرجاع الأنظمة من نسخ احتياطية نظيفة ومراقبتها عن كثب للتأكد من عدم عودة المهاجم)، و(6) Lessons Learned (الدروس المستفادة: اجتماع Post-Incident لمراجعة ما نجح وما فشل وتحديث الضوابط والـ Playbooks).',
          'خطأ قاتل في مرحلة الاحتواء هو إعادة تشغيل (Reboot) أو عمل Format للجهاز المصاب فورًا قبل أخذ نسخة من الذاكرة (RAM) والأدلة، لأنك كده بتمسح أثر المهاجم وتسيب الثغرة مفتوحة.',
        ],
        realWorldExample: {
          title: 'احتواء هجوم Ransomware مبكرًا بفضل Preparation',
          story:
            'فريق IT كان متدرب على خطة Containment وبيختبر استعادة الـ Offline Backups كل شهر. أول ما EDR أطلق تنبيه تشفير مريب، تم فصل الجهاز عن الشبكة وإلغاء حساب الخدمة المخترق خلال 12 دقيقة قبل ما ينتقل لسيرفرات الشركة، وتم الاسترجاع بدون دفع فدية.',
          takeaway:
            'أفضل لحظة تحدد فيها نجاح الاستجابة للحادثة هي مرحلة Preparation قبل وقوع الهجوم أصلًا.',
        },
        terms: [
          {
            term: 'Containment',
            meaning: 'مرحلة الاحتواء: عزل الأجهزة أو الحسابات المصابة لوقف انتشار الحادثة وتقليل الضرر.',
          },
          {
            term: 'Eradication',
            meaning: 'مرحلة الاستئصال: إزالة المهاجم وآثاره وسد الثغرة الجذرية التي سمحت بالدخول.',
          },
          {
            term: 'Recovery',
            meaning: 'إعادة الأنظمة للعمل الآمن من نسخ نظيفة مع مراقبة مكثفة.',
          },
          {
            term: 'Lessons Learned',
            meaning: 'مراجعة ما بعد الحادثة لتحسين السياسات وقواعد الرصد ومنع تكرارها.',
          },
        ],
        practicalTask: {
          title: 'ترتيب قرارات استجابة خلال حادثة Ransomware',
          steps: [
            'رتّب الإجراءات دي على مراحل IR الست: تحديث Playbook، عزل السيرفر المصاب عن الشبكة، التحقق من وجود عملية تشفير نشطة، إغلاق ثغرة RDP، استعادة نسخة احتياطية نظيفة، تجهيز قائمة هواتف الطوارئ مسبقًا.',
          ],
          expectedOutcome:
            'هتمتلك خارطة تصرف هادئة ومنظمة لأي حادثة أمنية.',
        },
        reviewPoints: [
          'أهم إجراء أولي عند الاشتباه الفعلي هو Containment (العزل) وليس حذف الملفات عشوائيًا.',
          'لا تعد تشغيل الجهاز المصاب قبل استشارة فريق DFIR لعدم فقدان أدلة RAM.',
          'مرحلة Lessons Learned تحوّل كل حادثة إلى ترقية دائمة في دفاعات المؤسسة.',
        ],
      },
      {
        id: 'm13-l2',
        moduleId: 13,
        order: 2,
        title: 'ترتيب التطاير (Order of Volatility) وجمع الأدلة ببصمة SHA-256',
        englishSubtitle: 'RFC 3227 Order of Volatility & Forensic Imaging',
        durationMinutes: 15,
        summary:
          'إيه الدليل اللي لازم تجمعُه الأول قبل ما يختفي، وليه المحقق بيشتغل على Bit-stream Image محمية بـ SHA-256 مش على الأصل.',
        explanation: [
          'مش كل الأدلة الرقمية بنفس الثبات. معيار RFC 3227 بيحدد Order of Volatility (ترتيب التطاير: اجمع الأكثر اختفاءً أولًا): (1) مسجلات المعالج والذاكرة المؤقتة CPU Cache & RAM (اللي فيها العمليات النشطة ومفاتيح التشفير وكلمات مرور في الذاكرة — وبتطير لو قطعت الكهرباء)، (2) الاتصالات الشبكية النشطة وجداول التوجيه والعمليات، (3) الملفات المؤقتة، (4) القرص الصلب والتخزين الدائم (Disk)، و(5) النسخ الاحتياطية والسجلات المطبوعة أو المؤرشفة.',
          'قاعدة جنائية ذهبية: ممنوع إجراء التحليل على القرص الأصلي مباشرة! المحقق بياخد نسخة كاملة مطابقة بت-ل-بت (Bit-stream / Forensic Image) باستخدام Hardware أو Software Write Blocker يمنع أي كتابة ولو بايت واحد على الأصل.',
          'فور أخذ النسخة بنحسب لها Hash (SHA-256) ونسجّله رسميًا. قبل التحليل وبعده بنعيد الحساب لو القيمتان متطابقتان فهذا يثبت علميًا وقانونيًا إن الدليل لم يتعدل أبدًا.',
        ],
        realWorldExample: {
          title: 'ضياع دليل Fileless بسبب فصل الكهرباء عن السيرفر',
          story:
            'فني دعم فني خاف من استمرار اختراق فسحب كابل الكهرباء عن السيرفر فورًا. البرمجية الخبيثة كانت شغالة داخل الرام فقط، فاختفت تمامًا مع إعادة التشغيل وفقد المحققون فرصة تحديد طريقة الدخول ومفاتيح C2.',
          takeaway:
            'عزل كابل الشبكة (Network Disconnect) مع إبقاء الطاقة لجمع الرام أفضل في معظم تحقيقات DFIR.',
        },
        terms: [
          {
            term: 'Order of Volatility',
            meaning: 'ترتيب جمع الأدلة من الأكثر سرعة في الزوال (RAM/الشبكة) إلى الأكثر ثباتًا (الأقراص/الأرشيف).',
          },
          {
            term: 'Write Blocker',
            meaning: 'أداة مادية أو برمجية تمنع الكتابة أو التعديل على وسيط التخزين الأصلي أثناء النسخ الجنائي.',
          },
          {
            term: 'Forensic Image',
            meaning: 'نسخة رقمية كاملة مطابقة بت-ل-بت تشمل الملفات الظاهرة والمحذوفة والمساحات غير المخصصة.',
          },
          {
            term: 'Evidence Integrity',
            meaning: 'إثبات عدم تعرض الدليل الرقمي لأي تغيير بمقارنة بصمة SHA-256 عند الجمع والتحليل.',
          },
        ],
        practicalTask: {
          title: 'ترتيب 5 مصادر أدلة من الأكثر تطايرًا للأكثر ثباتًا',
          steps: [
            'رتب المصادر التالية حسب Order of Volatility: Hard Disk، Active TCP Connections، Backup Tape، RAM Contents، Temporary Cache Files.',
            'اشرح ليه التحقق بـ SHA-256 ضروري قبل تسليم الدليل لأي جهة.',
          ],
          expectedOutcome:
            'هتطبق أهم قاعدة معيارية في جمع الأدلة الرقمية (RFC 3227).',
        },
        reviewPoints: [
          'اجمع الـ RAM والاتصالات النشطة قبل القرص الصلب.',
          'استخدم Write Blocker واشتغل دائمًا على Forensic Image وليس الأصل.',
          'تطابق SHA-256 قبل وبعد النقل يثبت سلامة الدليل الرقمي.',
        ],
      },
      {
        id: 'm13-l3',
        moduleId: 13,
        order: 3,
        title: 'سلسلة الحيازة (Chain of Custody) وبناء الخط الزمني UTC بـ Autopsy',
        englishSubtitle: 'Chain of Custody & Forensic Timeline Analysis',
        durationMinutes: 15,
        summary:
          'إزاي توثق حركة الدليل عشان يقبل قانونيًا، وإزاي ترتب أحداث الاختراق على خط زمني موحد بـ UTC باستخدام أداة Autopsy.',
        explanation: [
          'حتى لو جمعت أقوى دليل تقني في العالم، ممكن يُرفض قانونيًا في المحكمة أو التحقيق الإداري لو مفيش Chain of Custody (سلسلة حيازة) موثقة بدون فجوات. النموذج لازم يجاوب بدقة على: مين جمع الدليل؟ إمتى وفين؟ الرقم التسلسلي/وصف الحرز؟ قيمة SHA-256؟ مين استلمه وسلّمه وفي أي ساعة وتاريخ؟ وأين تم تخزينه بأمان؟',
          'أثناء التحليل داخل منصة Autopsy (النسخة المجانية مفتوحة المصدر)، المحقق بيجمع أحداث الملفات (MACB Timestamps: Modified, Accessed, Changed, Born/Created) مع سجلات المتصفح والسيرفر في خط زمني واحد (Timeline).',
          'القاعدة الأساسية في بناء الخط الزمني هي توحيد كل الساعات على توقيت UTC (Coordinated Universal Time) عشان فرق التوقيت الصيفي أو اختلاف دول السيرفرات ميعملش لخبطة قاتلة في ترتيب "إيه حصل قبل إيه".',
        ],
        realWorldExample: {
          title: 'توحيد ساعات سيرفرين في منطقتين زمنيتين مختلفتين',
          story:
            'سيرفر الويب كان بتوقيت UTC وسيرفر قاعدة البيانات بتوقيت القاهرة (UTC+2). لوحظ فرق ساعتين خلى المحقق يظن إن تسريب البيانات حصل قبل الاختراق! بعد تحويل كل السجلات لـ UTC بان التسلسل الحقيقي واضحًا 100%.',
          takeaway:
            'دايمًا حول كل الطوابع الزمنية إلى UTC واذكر انحراف الساعة (Clock Skew) في تقريرك.',
        },
        terms: [
          {
            term: 'Chain of Custody',
            meaning: 'سجل توثيق متسلسل يثبت من حاز الدليل ومتى وأين ونُقل لمن لضمان قبوله قانونيًا.',
          },
          {
            term: 'MACB Timestamps',
            meaning: 'أوقات الملف الجنائية: Modified وAccessed وChanged وBorn (تاريخ الإنشاء).',
          },
          {
            term: 'UTC',
            meaning: 'التوقيت العالمي المنسق؛ المعيار الموحد لترتيب خطوط الزمن الرقمية عبر الأنظمة.',
          },
          {
            term: 'Autopsy',
            meaning: 'منصة تحليل جنائي رقمي مفتوحة المصدر لفحص نسخ الأقراص واستعادة الملفات وبناء الخط الزمني.',
          },
        ],
        practicalTask: {
          title: 'تصميم بطاقة Chain of Custody مصغرة',
          steps: [
            'اعمل جدول صغير فيه: Case ID، Evidence ID، Description، SHA-256، Collected By، Date/Time (UTC)، Transferred To.',
            'املا البيانات لمجلد تجريبي افتراضي وجهزه كمرجع لتجربتك في برنامج Autopsy.',
          ],
          expectedOutcome:
            'هتعرف توثق أي دليل بنفس الدقة المطلوبة في فرق DFIR الاحترافية.',
        },
        reviewPoints: [
          'أي فجوة غير موثقة في Chain of Custody تطعن في مصداقية الدليل.',
          'توحيد الزمن على UTC يمنع أخطاء تفسير ترتيب الحوادث.',
          'تحليل Metadata والملفات المحذوفة بـ Autopsy يتم دائمًا على نسخة مكررة فقط.',
        ],
      },
      {
        id: 'm13-l4',
        moduleId: 13,
        order: 4,
        title: 'كتابة تقرير الحادثة المهني والتمييز بين الحقائق والاستنتاجات',
        englishSubtitle: 'Executive & Technical Incident Reporting',
        durationMinutes: 13,
        summary:
          'إزاي تكتب تقرير تحقيق رقمي قوي ومحايد يفهمه المدير غير التقني والمهندس التقني في نفس الوقت.',
        explanation: [
          'التقرير النهائي هو المنتج الفعلي اللي الإدارة أو المحكمة بتشوفه من كل شغلك. التقرير المهني بيتقسم لجزأين: Executive Summary (ملخص تنفيذي قصير ومباشر للإدارة بدون مصطلحات معقدة: ماذا حدث؟ ما الأثر؟ ما المطلوب الآن؟) وTechnical Findings (التفاصيل التقنية: نطاق التحقيق، الخط الزمني بـ UTC، مؤشرات IoCs، السبب الجذري Root Cause، التوصيات المحددة).',
          'القاعدة الذهبية للمحقق المحايد: افصل تمامًا بين Fact (حقيقة ثابتة بدليل مباشر زي سطر سجل أو قيمة SHA-256) وبين Assessment / Hypothesis (استنتاج أو احتمال مبني على قرائن). استخدم لغة موضوعية دقيقة بعيدًا عن المبالغة أو الاتهامات غير المدعومة.',
          'أضف في آخر التقرير خطة الإصلاح مرتبة بالأولوية (Immediate / Short-term / Long-term) مع تحديد المسؤول عن كل إجراء عشان الحادثة متتكررش تاني.',
        ],
        realWorldExample: {
          title: 'صياغة ملاحظة موضوعية داخل تقرير DFIR',
          story:
            'بدل كتابة "الموظف الفلاني سرب البيانات متعمدًا"، كتب المحقق: "تُظهر السجلات في 2026-12-01 الساعة 02:14 UTC عملية نسخ 1.8GB من جدول العملاء عبر الحساب user_42 من عنوان IP خارجي لم يُسجل مسبقًا (IoC). التوصية: التحقق من احتمال اختراق الحساب أو سوء الاستخدام."',
          takeaway:
            'الموضوعية والدليل القابل للتحقق هما اللي بيخلوا تقريرك موثوقًا قانونيًا ومهنيًا.',
        },
        terms: [
          {
            term: 'Executive Summary',
            meaning: 'ملخص تنفيذي موجز يوضح للإدارة الأثر والقرارات المطلوبة دون تفاصيل تقنية كثيفة.',
          },
          {
            term: 'Root Cause Analysis',
            meaning: 'تحديد السبب الجذري الذي أتاح وقوع الحادثة وليس مجرد الأعراض السطحية.',
          },
          {
            term: 'Fact vs Assessment',
            meaning: 'الفصل بين الدليل التقني الثابت وبين التفسير التحليلي المبني على القرائن.',
          },
          {
            term: 'Remediation Plan',
            meaning: 'خطة إصلاح مرتبة بالأولوية والجدول الزمني لإغلاق الثغرات ومنع تكرار الحادثة.',
          },
        ],
        practicalTask: {
          title: 'كتابة ملخص تنفيذي من 5 سطور لحادثة بسيطة',
          steps: [
            'تخيل حادثة محاولة دخول Brute Force نجحت على حساب بريد موظف وتم احتواؤها خلال 20 دقيقة.',
            'اكتب ملخصًا للإدارة يحتوي على: ماذا حدث، هل تسربت بيانات أم لا (وما الدليل)، ما الذي تم لإيقافه، وما الإجراء الوقائي القادم.',
          ],
          expectedOutcome:
            'هتكتسب مهارة التواصل المهني اللي بتميز المحلل المحترف عن الهاوي.',
        },
        reviewPoints: [
          'Executive Summary للإدارة، وTechnical Appendix للمهندسين.',
          'اربط كل استنتاج بدليل مباشر (سجل، Hash، أو طابع زمني UTC).',
          'رتب التوصيات من الأعلى خطورة والأسرع تطبيقًا (Quick Wins).',
        ],
      },
    ],
    quiz: [
      {
        id: 'm13-q1',
        question: 'وفقًا لترتيب التطاير (Order of Volatility)، أي من التالي يجب جمعه أولًا قبل غيره؟',
        options: [
          'النسخ الاحتياطية المؤرشفة',
          'القرص الصلب الداخلي',
          'محتويات الذاكرة العشوائية RAM والاتصالات النشطة',
          'السجلات المطبوعة على الورق',
        ],
        correctIndex: 2,
        explanation: 'بيانات الـ RAM والاتصالات النشطة هي الأكثر تطايرًا وتضيع فور انقطاع الطاقة عن الجهاز.',
      },
      {
        id: 'm13-q2',
        question: 'ما الهدف الرئيسي من توثيق سلسلة الحيازة (Chain of Custody) في التحليل الجنائي الرقمي؟',
        options: [
          'زيادة سرعة استخراج الملفات المحذوفة',
          'ضمان إمكانية تتبع كل من تعامل مع الدليل لإثبات عدم التلاعب وقبوله قانونيًا',
          'تشفير القرص الصلب بكلمة مرور',
          'ضغط حجم ملفات السجلات',
        ],
        correctIndex: 1,
        explanation: 'Chain of Custody توثق تاريخ حيازة ونقل الدليل بدون فجوات للحفاظ على حجيته القانونية.',
      },
      {
        id: 'm13-q3',
        question: 'لماذا يجب توحيد جميع الطوابع الزمنية إلى UTC أثناء بناء الخط الزمني لحادثة؟',
        options: [
          'لتقليل حجم ملفات السجل',
          'لتفادي التباس فروق المناطق الزمنية والتوقيت الصيفي عند مقارنة أنظمة متعددة',
          'لأن Autopsy يرفض عرض التواريخ العادية',
          'لإخفاء عنوان IP الخاص بالمهاجم',
        ],
        correctIndex: 1,
        explanation: 'UTC يوحد المرجع الزمني بين الخوادم والسجلات القادمة من مناطق زمنية مختلفة.',
      },
    ],
  },
  {
    id: 14,
    slug: 'grc-nist-compliance-career',
    title: 'الحوكمة وإدارة المخاطر والالتزام والمسار المهني (GRC & Career)',
    englishTitle: 'Risk Management, NIST CSF 2.0, Compliance & Certifications',
    category: 'basics',
    difficulty: 'مبتدئ',
    summary:
      'النطاق الخامس في CompTIA Security+ SY0-701 (20%) ومسار الشهادات العالمي: إدارة المخاطر، إطار NIST CSF 2.0، الامتثال (ISO 27001 / GDPR / PCI-DSS)، BCP/DRP، وخريطة الوظائف والشهادات الحقيقية.',
    estimatedHours: 3,
    lessons: [
      {
        id: 'm14-l1',
        moduleId: 14,
        order: 1,
        title: 'إدارة المخاطر (Risk Management) وحساب SLE وALE',
        englishSubtitle: 'Risk Assessment, Mitigation Strategies & BIA',
        durationMinutes: 14,
        summary:
          'إزاي الشركات بتحسب حجم الخطر بالأرقام وتقرر إمتى تعالج، أو تقبل، أو تنقل، أو تتجنب الخطر.',
        explanation: [
          'مفيش نظام آمن 100% ومفيش ميزانية لا نهائية؛ لذلك الأمن السيبراني في الشركات هو إدارة مخاطر (Risk Management). التقييم النوعي (Qualitative) بيصنف الخطر (Low/Medium/High/Critical) حسب الاحتمالية والأثر، أما التقييم الكمي (Quantitative) فبيحسبه بالأرقام المالية: SLE (خسارة الحادثة الواحدة = قيمة الأصل AV × نسبة التضرر EF)، وALE (الخسارة السنوية المتوقعة = SLE × معدل التكرار السنوي ARO).',
          'بعد حساب الخطر، الإدارة بتختار استراتيجية واحدة من 4: Mitigate (التخفيف بوضع ضابط أمني يقلل الخطر)، Transfer (نقل الأثر المالي عبر تأمين سيبراني Cyber Insurance أو عقد مورد)، Avoid (تجنب النشاط الخطير نفسه وإيقافه)، أو Accept (قبول الخطر رسميًا لما تكون تكلفة الحماية أعلى من الخسارة المحتملة).',
          'أما تحليل أثر الأعمال BIA (Business Impact Analysis) فبيحدد أهم الأنظمة ومقاييس الاستعادة: RTO (أقصى وقت مسموح لتوقف الخدمة قبل رجوعها) وRPO (أقصى كمية بيانات مقبول فقدانها حسب توقيت آخر Backup).',
        ],
        realWorldExample: {
          title: 'قرار استثماري مبني على ALE وليس التخمين',
          story:
            'توقف سيرفر مبيعات يكلف 50,000$ في الحادثة (SLE)، وبيحصل مرة كل سنتين (ARO=0.5)، فـ ALE = 25,000$ سنويًا. لما عرض فريق الأمان حل حماية عالي التوافر بتكلفة 6,000$ سنويًا، الإدارة وافقت فورًا لأن العائد واضح بالأرقام.',
          takeaway:
            'تكلفة الضابط الأمني لا يجب أن تتجاوز قيمة الخطر المتوقع (ALE) اللي بيحميه.',
        },
        terms: [
          {
            term: 'SLE / ALE',
            meaning: 'SLE الخسارة المتوقعة في الحادثة الواحدة، وALE الخسارة السنوية المتوقعة (SLE × ARO).',
          },
          {
            term: 'Risk Mitigation / Transfer',
            meaning: 'Mitigation تقليل الخطر بضوابط، وTransfer نقله لطرف آخر مثل شركة التأمين.',
          },
          {
            term: 'RTO',
            meaning: 'Recovery Time Objective: أقصى زمن توقف مسموح به قبل إعادة تشغيل الخدمة.',
          },
          {
            term: 'RPO',
            meaning: 'Recovery Point Objective: أقصى فترة بيانات مقبول فقدانها (تحدد تكرار النسخ الاحتياطي).',
          },
        ],
        practicalTask: {
          title: 'حساب ALE واختيار استراتيجية معالجة',
          steps: [
            'أصل قيمته 100,000$، نسبة الخسارة المحتملة (EF) = 40%، ومعدل حدوثها (ARO) = 0.25 مرة في السنة.',
            'احسب SLE ثم ALE.',
            'لو تكلفة الضابط 2,000$ سنويًا، أي استراتيجية تختار؟',
          ],
          expectedOutcome:
            'هتتحدث بلغة الإدارة والميزانيات بنفس دقة أسئلة Security+ Domain 5.',
        },
        reviewPoints: [
          'SLE = AV × EF، وALE = SLE × ARO.',
          'التأمين السيبراني (Cyber Insurance) مثال مباشر على Risk Transfer.',
          'RTO للزمن المسموح للتعافي؛ RPO لتكرار النسخ الاحتياطي.',
        ],
      },
      {
        id: 'm14-l2',
        moduleId: 14,
        order: 2,
        title: 'إطار NIST CSF 2.0 ومعايير الامتثال (ISO 27001 / GDPR / PCI-DSS)',
        englishSubtitle: 'NIST CSF 2.0 Functions, Compliance & Policies',
        durationMinutes: 14,
        summary:
          'الفرق بين الأمن (Security) والامتثال (Compliance)، وإزاي NIST CSF 2.0 بينظم برنامج حماية كامل في 6 وظائف.',
        explanation: [
          'إطار NIST Cybersecurity Framework (CSF 2.0) هو المرجع العالمي اللي بتبني عليه الشركات برامج الأمن السيبراني في 6 وظائف أساسية: Govern (الحوكمة والاستراتيجية — أُضيفت كمظلة مركزية في نسخة 2.0!)، Identify (حصر الأصول والمخاطر)، Protect (تطبيق الضوابط والتدريب)، Detect (المراقبة والكشف)، Respond (الاستجابة للحوادث)، وRecover (الاستعادة والتحسين).',
          'بجانب الأطر الاسترشادية فيه معايير وتنظيمات إلزامية (Compliance): ISO/IEC 27001 (معيار دولي لبناء نظام إدارة أمن معلومات ISMS وشهادته للشركات)، GDPR (لائحة حماية البيانات الشخصية في الاتحاد الأوروبي)، PCI-DSS (معيار أمان بيانات بطاقات الدفع الإلكتروني)، وHIPAA (حماية البيانات الطبية في أمريكا).',
          'مهم تفهم الفرق بين Policy (سياسة عامة إلزامية من الإدارة زي Password Policy أو AUP)، Standard (مواصفة تقنية محددة زي استخدام AES-256)، Procedure (خطوات تنفيذ عملية خطوة بخطوة)، وGuideline (إرشاد غير إلزامي).',
        ],
        realWorldExample: {
          title: 'اجتياز تدقيق PCI-DSS لشركة دفع إلكتروني',
          story:
            'شركة بتقبل بطاقات بنكية كانت مطالبة بتشفير بيانات البطاقات وعزلها في شبكة منفصلة وإجراء فحوصات ثغرات ربع سنوية. بربط الإجراءات بوظائف NIST CSF 2.0 وتوثيق السياسات، نجحت في التدقيق وتفادت غرامات وإيقاف التعامل البنكي.',
          takeaway:
            'الامتثال (Compliance) ليس بديلًا عن الأمان الحقيقي، لكنه يوفر خط أساس منظم ومساءلة قانونية واضحة.',
        },
        terms: [
          {
            term: 'NIST CSF 2.0',
            meaning: 'إطار العمل القياسي من NIST ذو 6 وظائف: Govern, Identify, Protect, Detect, Respond, Recover.',
          },
          {
            term: 'ISO/IEC 27001',
            meaning: 'معيار دولي لإنشاء وتدقيق نظام إدارة أمن المعلومات (ISMS) في المؤسسات.',
          },
          {
            term: 'GDPR / PCI-DSS',
            meaning: 'GDPR لحماية خصوصية البيانات، وPCI-DSS لأمان بيانات البطاقات البنكية.',
          },
          {
            term: 'AUP',
            meaning: 'Acceptable Use Policy: سياسة تحدد الاستخدام المسموح والممنوع لأجهزة وشبكة المؤسسة.',
          },
        ],
        practicalTask: {
          title: 'مطابقة 6 إجراءات من المنهج مع وظائف NIST CSF 2.0',
          steps: [
            'طابق كل إجراء بالوظيفة المناسبة (Govern / Identify / Protect / Detect / Respond / Recover):',
            'حصر السيرفرات، تفعيل MFA، تشغيل SIEM، كتابة سياسة AUP، عزل جهاز مصاب، استعادة Backup.',
          ],
          expectedOutcome:
            'هتشوف كل اللي درسته في الـ 14 وحدة متجمع داخل صورة استراتيجية واحدة.',
        },
        reviewPoints: [
          'نسخة NIST CSF 2.0 أضافت وظيفة Govern كمظلة تحكم باقي الوظائف الخمس.',
          'PCI-DSS خاص ببطاقات الدفع، وGDPR بخصوصية البيانات، وISO 27001 بنظام إدارة الأمان.',
          'السياسة (Policy) إلزامية وعامة؛ الإجراء (Procedure) خطوات تنفيذ تفصيلية.',
        ],
      },
      {
        id: 'm14-l3',
        moduleId: 14,
        order: 3,
        title: 'المسارات الوظيفية والشهادات العالمية المعتمدة وخطة الـ 90 يوم',
        englishSubtitle: 'Cybersecurity Career Paths & Real Certifications Roadmap',
        durationMinutes: 14,
        summary:
          'خريطة حقيقية بدون وعود وهمية: الفرق بين Blue Team وRed Team وGRC وCloud، وترتيب الشهادات المعترف بيها عالميًا.',
        explanation: [
          'مجال الأمن السيبراني مش وظيفة واحدة؛ بينقسم لمسارات واضحة: Blue Team / Defensive (SOC Analyst، Incident Responder، Detection Engineer)، Red Team / Offensive (Penetration Tester، Web AppSec Tester)، Cloud & DevSecOps Security، وGRC (Governance, Risk & Compliance / Auditor). البداية الواقعية والأكثر طلبًا للمبتدئين هي مسار SOC / Blue Team أو IT Support ثم التخصص.',
          'خريطة الشهادات الحقيقية حسب مستواك (مش كلها دفعة واحدة!): للمبتدئين: Google Cybersecurity Professional Certificate (فهم عملي وأدوات SOC وLinux/SQL)، CompTIA Security+ (SY0-701 — المعيار العالمي الأول للوظائف المبتدئة). للمتوسطين: CompTIA CySA+ أو Blue Team Level 1 (للدفاع)، وPNPT أو eJPT (للاختبار الأخلاقي). للمتقدمين: OSCP (هجومي عملي)، وCISSP أو CISM (إداري واستراتيجي بعد سنوات خبرة).',
          'عشان تشتغل فعلًا، الشهادة لوحدها مش كفاية؛ اعمل Portfolio حقيقي على GitHub: سكربتات Python دفاعية (FIM وLog Parser)، ملخصات حل مختبرات TryHackMe أو PortSwigger أو OverTheWire Bandit، وتقارير تحليل حزم PCAP تدريبية.',
        ],
        realWorldExample: {
          title: 'خطة تطبيق واقعية لـ 90 يوم بعد إنهاء الأكاديمية',
          story:
            'الشهر 1: إنهاء OverTheWire Bandit وتجهيز Ubuntu/VirtualBox وPython ومراجعة Security+ Domain 1-2. الشهر 2: حل 10 مختبرات في PortSwigger Web Security Academy + مسار SOC Level 1 في TryHackMe. الشهر 3: رفع 2 مشاريع Python دفاعية على GitHub والتحضير الجاد لامتحان Security+ SY0-701.',
          takeaway:
            'الفهم العميق + مشاريع عملية موثقة على GitHub + شهادة معترف بها = أفضل تذكرة دخول لسوق العمل.',
        },
        terms: [
          {
            term: 'Blue Team / Red Team',
            meaning: 'Blue Team مسؤول عن الدفاع والمراقبة والاستجابة؛ Red Team لاختبار الاختراق المصرح به.',
          },
          {
            term: 'Security+ SY0-701',
            meaning: 'أشهر شهادة عالمية معتمدة للمبتدئين وتغطي 5 نطاقات دفاعية وإدارية.',
          },
          {
            term: 'CySA+ / BTL1',
            meaning: 'شهادات عملية متوسطة تركز على تحليل SOC وSIEM والاستجابة للحوادث.',
          },
          {
            term: 'Portfolio',
            meaning: 'ملف أعمال عملي على GitHub يثبت مهارتك الفعلية في المشاريع والتقارير.',
          },
        ],
        practicalTask: {
          title: 'تحديد مسارك وتجهيز أول مشروع في الـ Portfolio',
          steps: [
            'اختر مسارًا مبدئيًا واحدًا للتركيز عليه خلال الـ 90 يوم الجاية (SOC/Blue Team أو Web AppSec أو Cloud/DevSecOps أو GRC).',
            'اختر مشروعًا عمليًا واحدًا من الوحدة 9 أو 11 أو 13 لتبدأ توثيقه على GitHub.',
          ],
          expectedOutcome:
            'هتخرج من الأكاديمية بخطة تعلم ومشاريع واضحة ومبنية على طلب سوق العمل الحقيقي.',
        },
        reviewPoints: [
          'ابدأ بأساس قوي (Linux + Networking + Security+) قبل القفز للشهادات الهجومية الصعبة.',
          'مشاريع GitHub والتدريب على TryHackMe وPortSwigger وBandit تثبت عمليتك في المقابلات.',
          'التعلم المستمر والالتزام الأخلاقي والقانوني هما أساس النجاح طويل المدى في المجال.',
        ],
      },
    ],
    quiz: [
      {
        id: 'm14-q1',
        question: 'ما هي الوظيفة السادسة التي أُضيفت حديثًا في إصدار NIST CSF 2.0؟',
        options: ['Attack', 'Govern', 'Encrypt', 'Patch'],
        correctIndex: 1,
        explanation: 'أضاف NIST CSF 2.0 وظيفة Govern لتكون مظلة استراتيجية تشرف على Identify وProtect وDetect وRespond وRecover.',
      },
      {
        id: 'm14-q2',
        question: 'شراء وثيقة تأمين سيبراني (Cyber Insurance) لتغطية جزء من خسائر الاختراق يُعد مثالًا على:',
        options: ['Risk Avoidance', 'Risk Transfer', 'Risk Acceptance', 'Risk Ignoring'],
        correctIndex: 1,
        explanation: 'التأمين ينقل العبء المالي للخطر إلى طرف ثالث، وهو التعريف الدقيق لـ Risk Transfer.',
      },
      {
        id: 'm14-q3',
        question: 'أي معيار دولي يُلزم المؤسسات التي تعالج بطاقات الدفع الإلكتروني بضوابط أمنية صارمة لحماية البيانات؟',
        options: ['HIPAA', 'PCI-DSS', 'SMTP', 'OSPF'],
        correctIndex: 1,
        explanation: 'معيار PCI-DSS مخصص لحماية بيانات بطاقات الدفع ومعالجتها وتخزينها بأمان.',
      },
    ],
  },
];
