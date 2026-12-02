// All board data (docs/erd.md). Fake except the event with is_real: true (R1) and MEETING (R2).
// Times are Asia/Jerusalem. Import: import { EVENTS, MEMBERS, FIELDS, TIPS, MEETING } from '../data.js';

export const FIELDS = [
  { id: 'automation', name: 'אוטומציה' },
  { id: 'dev', name: 'פיתוח תוכנה' },
  { id: 'data', name: 'דאטה ו־AI' },
  { id: 'design', name: 'עיצוב UX' },
  { id: 'marketing', name: 'שיווק דיגיטלי' },
];

export const MEMBERS = [
  { id: 'm01', full_name: 'נועה ברק', initials: 'נב', field_id: 'automation', city: 'תל אביב', bio: 'בונה תהליכי n8n לעסקים קטנים.' },
  { id: 'm02', full_name: 'מיכל אדלר', initials: 'מא', field_id: 'dev', city: 'חיפה', bio: 'מפתחת Full Stack שאוהבת קוד נקי.' },
  { id: 'm03', full_name: 'רותם שגיא', initials: 'רש', field_id: 'data', city: 'ירושלים', bio: 'הופכת גיליונות לדשבורדים שמספרים סיפור.' },
  { id: 'm04', full_name: 'דנה לוין', initials: 'דל', field_id: 'design', city: 'רמת גן', bio: 'מעצבת ממשקים פשוטים למערכות מורכבות.' },
  { id: 'm05', full_name: 'שירה כהן', initials: 'שכ', field_id: 'marketing', city: 'באר שבע', bio: 'מחברת קמפיינים לאוטומציות דיוור.' },
  { id: 'm06', full_name: 'יעל מור', initials: 'ימ', field_id: 'automation', city: 'חיפה', bio: 'מחליפה עבודה ידנית בזרימות Make.' },
  { id: 'm07', full_name: 'הילה דרור', initials: 'הד', field_id: 'dev', city: 'תל אביב', bio: 'כותבת אינטגרציות API לכל דבר.' },
  { id: 'm08', full_name: 'ענבל רז', initials: 'ער', field_id: 'data', city: 'מודיעין', bio: 'מלמדת צוותים לעבוד עם מודלי שפה.' },
  { id: 'm09', full_name: 'תמר גולן', initials: 'תג', field_id: 'design', city: 'ירושלים', bio: 'חוקרת משתמשים ומתרגמת צרכים לאפיון.' },
  { id: 'm10', full_name: 'אורית חן', initials: 'אח', field_id: 'marketing', city: 'נתניה', bio: 'כותבת תוכן ומודדת כל קליק.' },
  { id: 'm11', full_name: 'ליאת פרץ', initials: 'לפ', field_id: 'automation', city: 'באר שבע', bio: 'מטמיעה CRM ומחברת אותו לכל המערכות.' },
  { id: 'm12', full_name: 'גלית שמש', initials: 'גש', field_id: 'dev', city: 'רמת גן', bio: 'בונה כלים פנימיים עם Claude Code.' },
];

export const EVENTS = [
  { id: 'e01', date: '2026-11-04', start_time: '19:00', end_time: '20:30', title: 'מבוא ל־n8n למתחילות', location: 'אונליין', description: 'בונות יחד את הזרימה הראשונה, צעד אחר צעד.', is_real: false },
  { id: 'e02', date: '2026-11-12', start_time: '20:00', end_time: '21:00', title: 'ערב שאלות על אוטומציה', location: 'אונליין', description: 'מביאות תהליך מהעבודה ופותרות אותו יחד.', is_real: false },
  { id: 'e03', date: '2026-11-19', start_time: '18:30', end_time: '21:00', title: 'מפגש נטוורקינג', location: 'תל אביב', description: 'היכרות, קפה ושיחות על פרויקטים.', is_real: false },
  { id: 'e04', date: '2026-11-26', start_time: '20:00', end_time: '21:30', title: 'סדנת פרומפטים מעשית', location: 'אונליין', description: 'איך לכתוב הנחיה שמביאה תוצאה בפעם הראשונה.', is_real: false },
  { id: 'e05', date: '2026-12-02', start_time: '21:00', end_time: '', title: 'איך לנהל פרויקט שלם עם Claude Code', location: 'אונליין', description: 'הדגמה חיה: מאפיון ועד עמוד באוויר, עם כמה סשנים במקביל.', is_real: true },
  { id: 'e06', date: '2026-12-09', start_time: '19:30', end_time: '21:00', title: 'חיבור טפסים ל־CRM', location: 'אונליין', description: 'מטופס באתר לרשומה במערכת, בלי העתק־הדבק.', is_real: false },
  { id: 'e07', date: '2026-12-16', start_time: '18:00', end_time: '20:00', title: 'קפה ואוטומציה', location: 'חיפה', description: 'מפגש פתוח לשיתוף כלים ורעיונות.', is_real: false },
  { id: 'e08', date: '2026-12-23', start_time: '20:00', end_time: '21:30', title: 'דשבורד ראשון ב־Looker Studio', location: 'אונליין', description: 'מחברות מקור נתונים ובונות דוח שבועי.', is_real: false },
  { id: 'e09', date: '2026-12-30', start_time: '20:00', end_time: '21:00', title: 'סיכום שנה ותוכניות ל־2027', location: 'אונליין', description: 'מה למדנו השנה ומה בונים בשנה הבאה.', is_real: false },
  { id: 'e10', date: '2027-01-06', start_time: '19:00', end_time: '20:30', title: 'אבטחה בסיסית לאוטומציות', location: 'אונליין', description: 'מפתחות, הרשאות ומה לא לשמור בקוד.', is_real: false },
  { id: 'e11', date: '2027-01-13', start_time: '18:30', end_time: '21:00', title: 'האקתון קהילה', location: 'ירושלים', description: 'צוותים קטנים, בעיה אמיתית אחת, ערב אחד.', is_real: false },
  { id: 'e12', date: '2027-01-27', start_time: '20:00', end_time: '21:30', title: 'הצגת פרויקטים של חברות', location: 'אונליין', description: 'חמש חברות מציגות מה בנו החודש.', is_real: false },
];

// Tip of the day = TIPS[dayOfYear % TIPS.length]
export const TIPS = [
  'תתחילי מהתהליך שחוזר על עצמו הכי הרבה.',
  'תני שם ברור לכל צעד בזרימה.',
  'שמרי מפתחות API מחוץ לקוד.',
  'בדקי כל אוטומציה על נתוני דמה קודם.',
  'תיעוד קצר היום חוסך שעה מחר.',
  'תכנני מה קורה כשצעד נכשל.',
  'פרומפט טוב מתחיל בתפקיד, משימה ופורמט.',
  'פרקי משימה גדולה לצעדים קטנים.',
  'הוסיפי התראה כשזרימה נעצרת.',
  'אל תאחסני מידע אישי בלי סיבה.',
  'גרסה עובדת עדיפה על גרסה מושלמת.',
  'מדדי כמה זמן חסכת, ושתפי.',
  'שאלי את המודל להסביר לפני שהוא כותב.',
  'שמרי תבניות לזרימות שאת בונה שוב ושוב.',
  'קבעי מקור אמת אחד לכל נתון.',
  'בקשי מהמודל לבדוק את עצמו.',
  'commit קטן אחרי כל צעד שעובד.',
  'קראי את הודעת השגיאה עד הסוף.',
  'השתמשי במשתני סביבה לכל הגדרה משתנה.',
  'תני למשתמשת אחת לנסות לפני השקה.',
  'הגבילי הרשאות למה שבאמת נדרש.',
  'כתבי מה ה"גמור" לפני שמתחילות.',
  'השוו עלות של כלי מול זמן שהוא חוסך.',
  'שמרי לוג של מה שהאוטומציה עשתה.',
  'הפרידי בין סביבת ניסוי לסביבה חיה.',
  'אל תפחדי למחוק זרימה שכבר לא בשימוש.',
  'בקשי דוגמה לפני שמבקשים פתרון שלם.',
  'קבעי זמן קבוע בשבוע ללמידה.',
  'שתפי בקהילה גם את מה שלא עבד.',
  'בדקי נגישות: ניגודיות, מקלדת וגודל טקסט.',
  'גבי את הזרימות שלך לפני שינוי גדול.',
  'תחגגי כל אוטומציה שעלתה לאוויר.',
].map((text, index) => ({ index, text }));

// Next club meeting, countdown target (R2)
export const MEETING = {
  title: 'מפגש הקהילה הבא',
  starts_at: '2026-12-07T21:00:00+02:00',
};

export default { FIELDS, MEMBERS, EVENTS, TIPS, MEETING };
