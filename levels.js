// The exercises. "start" is already in the editor, "answer" is one correct solution.
// "size" changes the boxes: normal, wide, or stretch (as wide as their column).
const LEVELS = [
  {
    boxes: 3, start: '', answer: 'display: flex;',
    en: ['Put the boxes in a row', 'Boxes sit under each other by default. <code>display: flex</code> puts them side by side.'],
    ar: ['ضع الصناديق في صف واحد', 'تظهر الصناديق عادةً تحت بعضها. تجعلها <code>display: flex</code> جنبًا إلى جنب.']
  },
  {
    boxes: 3, start: 'display: flex;', answer: 'display: flex; justify-content: center;',
    en: ['Move them to the middle', '<code>justify-content</code> moves the boxes along the row. Try <code>center</code>.'],
    ar: ['انقلها إلى الوسط', 'تحرّك <code>justify-content</code> الصناديق على طول الصف. جرّب <code>center</code>.']
  },
  {
    boxes: 3, start: 'display: flex;', answer: 'display: flex; justify-content: space-between;',
    en: ['Push them apart', 'The first box stays at the start, the last goes to the end, and the free space goes between them.'],
    ar: ['باعد بينها', 'يبقى الصندوق الأول في البداية ويذهب الأخير إلى النهاية، وتوزَّع المساحة الفارغة بينها.']
  },
  {
    boxes: 3, start: 'display: flex;', answer: 'display: flex; align-items: center;',
    en: ['Move them down', '<code>align-items</code> moves the boxes across the row, which here means up and down.'],
    ar: ['انقلها إلى الأسفل', 'تحرّك <code>align-items</code> الصناديق في الاتجاه المعاكس للصف، أي إلى الأعلى والأسفل هنا.']
  },
  {
    boxes: 1, start: 'display: flex;', answer: 'display: flex; justify-content: center; align-items: center;',
    en: ['The exact centre', 'Centre one box in both directions. You already know the two lines you need.'],
    ar: ['المركز تمامًا', 'ضع صندوقًا واحدًا في الوسط في الاتجاهين. أنت تعرف السطرين المطلوبين.']
  },
  {
    boxes: 3, start: 'display: flex;', answer: 'display: flex; flex-direction: column; align-items: flex-end;',
    en: ['A column on the right', '<code>flex-direction: column</code> turns the row. Now <code>align-items</code> moves the boxes left and right.'],
    ar: ['عمود على اليمين', 'تحوّل <code>flex-direction: column</code> الصف إلى عمود، فتحرّك <code>align-items</code> الصناديق يمينًا ويسارًا.']
  },
  {
    boxes: 3, start: 'display: flex;', answer: 'display: flex; gap: 20px;',
    en: ['Add some air', 'Put exactly 20 pixels between the boxes with <code>gap</code>.'],
    ar: ['أضف مسافة', 'ضع 20 بكسل بالضبط بين الصناديق باستخدام <code>gap</code>.']
  },
  {
    boxes: 7, size: 'wide', start: 'display: flex;', answer: 'display: flex; flex-wrap: wrap;',
    en: ['Too many for one row', 'The boxes became narrow to fit. <code>flex-wrap</code> lets them continue on a new row.'],
    ar: ['عددها كبير على صف واحد', 'أصبحت الصناديق ضيقة لتتسع. تسمح لها <code>flex-wrap</code> بالانتقال إلى صف جديد.']
  },
  {
    boxes: 6, size: 'stretch', start: 'display: grid;', answer: 'display: grid; grid-template-columns: 1fr 1fr 1fr;',
    en: ['Three equal columns', 'With grid, you choose the columns. <code>1fr</code> means one part of the free space.'],
    ar: ['ثلاثة أعمدة متساوية', 'مع grid تختار أنت الأعمدة. تعني <code>1fr</code> جزءًا واحدًا من المساحة الفارغة.']
  },
  {
    boxes: 4, size: 'stretch', start: 'display: grid;', answer: 'display: grid; grid-template-columns: 2fr 1fr; gap: 12px;',
    en: ['A page layout', 'Make the first column twice as wide as the second, with 12 pixels between the boxes.'],
    ar: ['تخطيط صفحة', 'اجعل العمود الأول أعرض من الثاني بمرتين، مع 12 بكسل بين الصناديق.']
  }
];
