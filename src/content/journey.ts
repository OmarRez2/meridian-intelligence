import type { Bi } from '../data/types';

/**
 * The seven stages of the project, as recorded in the original project's documentation
 * (README, PROJECT_STATUS, IMPLEMENTATION_STATUS and the final presentation, read-only).
 *
 * `method` is the general approach; `project` is what the project's files record for the stage, with its
 * delivery state. Counts are quoted from those files, not recomputed here. Nothing is team-approved yet,
 * so a stage that is built and tested is "completed", never "approved".
 */
export type Stage = {
  id: string;
  title: Bi;
  line: Bi;
  method: Bi;
  project: Bi;
  state: 'completed' | 'progress';
  /** evidence named in the project files */
  evidence: Bi;
  /** what the moving diagram shows at this stage; always illustrative */
  shows: Bi;
};

export const STAGES: Stage[] = [
  {
    id: 'source',
    title: { en: 'Business and data understanding', ar: 'فهم الأعمال والبيانات' },
    line: { en: 'Records arrive in every shape.', ar: 'تصل السجلات بكل الأشكال.' },
    method: { en: 'Start from the business questions, then map where each answer lives: sales, purchasing, warehouse and application schemas, designed for transactions rather than analysis.', ar: 'البداية من أسئلة الأعمال، ثم تحديد مكان كل إجابة: مخططات المبيعات والمشتريات والمستودع والتطبيق، وهي مصممة للمعاملات لا للتحليل.' },
    project: { en: 'The source is Microsoft’s Wide World Importers OLTP database on SQL Server: a novelty-goods wholesaler with 663 customers, 227 stock items and 13 suppliers, January 2013 to May 2016. Sixteen core tables were also exported to CSV with a data dictionary.', ar: 'المصدر قاعدة بيانات Wide World Importers التشغيلية من Microsoft على SQL Server: تاجر جملة للسلع الطريفة لديه 663 عميلًا و227 صنفًا و13 موردًا، من يناير 2013 إلى مايو 2016. واستُخرج ستة عشر جدولًا أساسيًا أيضًا إلى ملفات CSV مع قاموس بيانات.' },
    state: 'completed',
    evidence: { en: 'Source scope document, data dictionary, 16 CSV exports', ar: 'مستند نطاق المصدر، وقاموس البيانات، و16 ملف CSV مستخرجًا' },
    shows: { en: 'Records of three kinds enter at uneven rates.', ar: 'تدخل سجلات من ثلاثة أنواع بمعدلات غير منتظمة.' },
  },
  {
    id: 'explore',
    title: { en: 'Data quality assessment', ar: 'تقييم جودة البيانات' },
    line: { en: 'Look before changing anything.', ar: 'انظر قبل أن تغيّر أي شيء.' },
    method: { en: 'Profile every table: row counts, keys, empty values, date ranges and how tables join. Each finding is written down before any transformation starts.', ar: 'تحليل كل جدول: عدد الصفوف، والمفاتيح، والقيم الفارغة، ونطاقات التواريخ، وطريقة ربط الجداول. تُدوَّن كل ملاحظة قبل بدء أي تحويل.' },
    project: { en: 'Eleven read-only SQL profiling scripts and a quality checklist. Findings include 4,626 sales lines with negative recorded profit, 227 recorded inventory discrepancies, and missing picker and backorder dates.', ar: 'أحد عشر سكربت SQL للقراءة فقط لتحليل البيانات، وقائمة فحص للجودة. من الملاحظات: 4,626 سطر مبيعات بربح مسجَّل سالب، و227 فرقًا مسجَّلًا في المخزون، وتواريخ مفقودة للمجهِّز والطلبات المؤجلة.' },
    state: 'completed',
    evidence: { en: '11 profiling scripts, anomaly log', ar: '11 سكربت تحليل، وسجل الحالات الشاذة' },
    shows: { en: 'Records slow down and are sampled as they are inspected.', ar: 'تتباطأ السجلات وتُفحص عيّنات منها.' },
  },
  {
    id: 'prepare',
    title: { en: 'Cleaning and ETL', ar: 'التنظيف وETL' },
    line: { en: 'Lanes form.', ar: 'تتشكل المسارات.' },
    method: { en: 'Type columns, align keys and join related tables in layers: raw copies first, then cleaned tables, then analysis-ready views, so every step can be re-run and checked.', ar: 'تحديد أنواع الأعمدة، ومواءمة المفاتيح، وربط الجداول المرتبطة على طبقات: نسخ خام أولًا، ثم جداول منظّفة، ثم عروض جاهزة للتحليل، بحيث يمكن إعادة تشغيل كل خطوة والتحقق منها.' },
    project: { en: 'A layered SQL Server warehouse: 48 Bronze tables, 31 Silver tables produced by 14 Python cleaning components, and 18 Gold views. The run was tested in an isolated database: 31 tables round-tripped and 80 trusted foreign keys.', ar: 'مستودع SQL Server متعدد الطبقات: 48 جدولًا برونزيًا، و31 جدولًا فضيًا تنتجها 14 مكوّن تنظيف بلغة Python، و18 عرضًا ذهبيًا. اختُبر التشغيل في قاعدة معزولة: 31 جدولًا مطابقًا ذهابًا وإيابًا و80 مفتاحًا أجنبيًا موثوقًا.' },
    state: 'completed',
    evidence: { en: 'ETL test result, 17/17 cleaning and 10/10 loader regression tests', ar: 'نتيجة اختبار ETL، واختبارات انحدار 17 من 17 للتنظيف و10 من 10 للمُحمِّل' },
    shows: { en: 'Records sort into three lanes by kind.', ar: 'تُفرز السجلات في ثلاثة مسارات حسب النوع.' },
  },
  {
    id: 'validate',
    title: { en: 'Validation', ar: 'التحقق' },
    line: { en: 'Failures are held, not hidden.', ar: 'الأخطاء تُحتجز ولا تُخفى.' },
    method: { en: 'Every record passes explicit rules. A record that fails is kept and reported; it is never silently corrected. Totals are reconciled back to the source.', ar: 'يمر كل سجل بقواعد صريحة. السجل الذي يفشل يُحتفظ به ويُبلَّغ عنه ولا يُصحَّح بصمت. وتُطابق المجاميع مع المصدر.' },
    project: { en: 'Four integrity tests and twelve source reconciliations passed. The negative-profit lines, inventory discrepancies and two flagged purchase orders are preserved as findings, not repaired.', ar: 'نجحت أربعة اختبارات سلامة واثنتا عشرة مطابقة مع المصدر. وأُبقيت أسطر الربح السالب وفروق المخزون وأمرا الشراء المُعلَّمان كملاحظات، دون إصلاح.' },
    state: 'completed',
    evidence: { en: '4/4 integrity tests, 12 reconciliations', ar: '4 من 4 اختبارات سلامة، و12 مطابقة' },
    shows: { en: 'A gate diverts failing records to a review tray.', ar: 'بوابة تحوّل السجلات الفاشلة إلى درج المراجعة.' },
  },
  {
    id: 'model',
    title: { en: 'Dimensional modelling', ar: 'النمذجة البُعدية' },
    line: { en: 'Points become shapes.', ar: 'النقاط تصبح أشكالًا.' },
    method: { en: 'Facts and dimensions get shared definitions in a star schema, so a measure such as revenue means the same thing on every page.', ar: 'تحصل الحقائق والأبعاد على تعريفات مشتركة في مخطط نجمي، فيكون لمقياس مثل الإيرادات المعنى نفسه في كل صفحة.' },
    project: { en: 'The submitted Power BI model has 6 fact tables (invoice lines, order lines, purchase lines, stock movements, customer ledger and supplier ledger), 9 dimensions, and 1 bridge table for products that belong to several stock groups. Of its 32 relationships, 29 are active and one filters in both directions.', ar: 'يضم نموذج Power BI المُسلَّم 6 جداول حقائق (سطور الفواتير، وسطور الطلبات، وسطور المشتريات، وحركات المخزون، ودفتر العملاء، ودفتر الموردين) و9 أبعاد، وجدولًا جسريًا واحدًا للمنتجات التي تنتمي إلى أكثر من مجموعة. ومن علاقاته الـ32 هناك 29 علاقة نشطة، وعلاقة واحدة تعمل في الاتجاهين.' },
    state: 'completed',
    evidence: { en: '32 relationship checks, no unmatched values', ar: '32 فحصًا للعلاقات، بلا قيم غير مطابقة' },
    shows: { en: 'Records become typed shapes arranged in a lattice.', ar: 'تتحول السجلات إلى أشكال مصنّفة مرتبة في شبكة.' },
  },
  {
    id: 'bi',
    title: { en: 'Power BI reporting', ar: 'تقارير Power BI' },
    line: { en: 'Shapes accumulate into evidence.', ar: 'تتراكم الأشكال لتصبح دليلًا.' },
    method: { en: 'Measures and visuals turn the model into answers. Each page addresses one area and uses the same definitions.', ar: 'تحوّل المقاييس والعناصر المرئية النموذجَ إلى إجابات. تتناول كل صفحة مجالًا واحدًا بالتعريفات نفسها.' },
    project: { en: '71 DAX measures across eight report pages. All 213 checks (71 measures in three filter contexts) matched the release baseline, and seven measures matched a separate calculation from the source files. Not every navigation button has a recorded test.', ar: '71 مقياس DAX عبر ثماني صفحات تقرير. طابقت الفحوص الـ213 كلها (71 مقياسًا في ثلاثة سياقات تصفية) النسخة المرجعية للإصدار، وطابقت سبعة مقاييس حسابًا منفصلًا من ملفات المصدر. ولم يُسجَّل اختبار لكل زر تنقل.' },
    state: 'completed',
    evidence: { en: 'Release validation, separate CSV comparison', ar: 'التحقق من الإصدار، ومقارنة منفصلة مع ملفات CSV' },
    shows: { en: 'Shapes stack into bars that keep growing.', ar: 'تتراص الأشكال في أعمدة تواصل النمو.' },
  },
  {
    id: 'insight',
    title: { en: 'Insights and recommendations', ar: 'الرؤى والتوصيات' },
    line: { en: 'Evidence becomes a recommendation.', ar: 'الدليل يصبح توصية.' },
    method: { en: 'Each result is reconciled before it is interpreted, and each insight states its evidence, its limits and a recommendation.', ar: 'تُطابق كل نتيجة قبل تفسيرها، وتذكر كل رؤية دليلها وحدودها وتوصيتها.' },
    project: { en: 'The team catalogued eight evidence-backed insights for the final presentation. They await formal team approval; this website adds its own clearly labelled analysis alongside them.', ar: 'وثّق الفريق ثماني رؤى مدعومة بالأدلة للعرض النهائي، وهي بانتظار الاعتماد الرسمي من الفريق. ويضيف هذا الموقع تحليله الخاص بجانبها مع تمييزه بوضوح.' },
    state: 'progress',
    evidence: { en: 'Insights catalogue, final presentation', ar: 'سجل الرؤى، والعرض النهائي' },
    shows: { en: 'The tallest bar is compared with the average and carried into a note.', ar: 'يُقارن العمود الأعلى بالمتوسط ويُنقل إلى ملاحظة.' },
  },
];
