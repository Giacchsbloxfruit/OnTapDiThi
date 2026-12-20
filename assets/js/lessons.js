const SUBJECTS = [
  ["toan","Toán"],["ngu-van","Ngữ văn"],["tieng-anh","Tiếng Anh"],["vat-ly","Vật lí"],["hoa-hoc","Hóa học"],["sinh-hoc","Sinh học"],["lich-su","Lịch sử"],["dia-ly","Địa lí"],["gdkt-pl","Giáo dục Kinh tế và Pháp luật"],["tin-hoc","Tin học"],["cong-nghe","Công nghệ"],["gdqp-an","GDQP-AN"]
];
const BOOKS = {kntt:"Kết nối tri thức",cd:"Cánh Diều",ctst:"Chân trời sáng tạo"};
const DATA = {
 "hoa-hoc":[
  {chapter:"Chương 1 · Cân bằng hóa học",title:"Sự điện li",summary:"Khái niệm chất điện li, chất điện li mạnh – yếu và phương trình điện li.",body:[["Khái niệm","Sự điện li là quá trình phân li các chất khi tan trong nước thành ion. Dung dịch có ion chuyển động tự do có khả năng dẫn điện."],["Phân loại","Chất điện li mạnh phân li gần như hoàn toàn; chất điện li yếu chỉ phân li một phần. Chất không điện li không tạo ion đáng kể trong nước."],["Cách viết phương trình","Viết chất điện li mạnh bằng mũi tên một chiều (→); chất điện li yếu bằng mũi tên hai chiều (⇌)."]],remember:"Phân biệt chất điện li mạnh/yếu dựa vào mức độ phân li, không dựa đơn thuần vào nồng độ dung dịch."},
  {chapter:"Chương 1 · Cân bằng hóa học",title:"Acid – base – pH",summary:"Thuyết Brønsted–Lowry, môi trường dung dịch và cách tính pH.",body:[["Acid và base","Acid là chất cho proton H⁺; base là chất nhận proton H⁺. Một chất có thể thể hiện vai trò khác nhau tùy phản ứng."],["Thang pH","Ở 25°C, pH = −log[H⁺]. Dung dịch trung tính có pH = 7; acid có pH nhỏ hơn 7; base có pH lớn hơn 7."],["Liên hệ pH và pOH","Ở 25°C: pH + pOH = 14. Khi biết nồng độ ion H⁺, thay trực tiếp vào công thức pH."]],formula:"pH = −log[H⁺]     |     pOH = −log[OH⁻]     |     pH + pOH = 14",remember:"[H⁺] tính bằng mol/L. Cần chú ý đổi đơn vị và xét H⁺ hoặc OH⁻ dư khi trộn dung dịch."},
  {chapter:"Chương 2 · Nitrogen và sulfur",title:"Nitrogen",summary:"Trạng thái tự nhiên, cấu tạo phân tử và tính chất cơ bản của nitrogen.",body:[["Vị trí và cấu tạo","Nitrogen có số hiệu nguyên tử 7, phân tử đơn chất thường tồn tại dạng N₂ với liên kết ba bền."],["Tính chất","Ở điều kiện thường, nitrogen khá trơ do liên kết N≡N bền. Ở điều kiện thích hợp, nitrogen có thể tham gia phản ứng với hydrogen hoặc oxygen."],["Vai trò","Nitrogen là thành phần lớn của không khí và có vai trò trong chu trình nitrogen của tự nhiên."]],remember:"Liên kết ba làm N₂ kém hoạt động ở điều kiện thường; nhiệt độ và điều kiện phản ứng ảnh hưởng rõ đến tính phản ứng."}
 ],
 "vat-ly":[
  {chapter:"Chương · Dao động và sóng",title:"Các đại lượng đặc trưng của sóng",summary:"Bước sóng, chu kì, tần số, tốc độ truyền sóng.",body:[["Bước sóng","Bước sóng λ là quãng đường sóng truyền được trong một chu kì, đồng thời là khoảng cách giữa hai điểm gần nhau nhất dao động cùng pha."],["Chu kì và tần số","Chu kì T là thời gian thực hiện một dao động; tần số f là số dao động trong một giây. Hai đại lượng liên hệ f = 1/T."],["Tốc độ truyền sóng","Tốc độ truyền sóng phụ thuộc môi trường. Khi sóng truyền đều, quãng đường truyền trong một chu kì bằng một bước sóng."]],formula:"v = λf = λ/T     |     f = 1/T",remember:"Đổi λ về mét nếu muốn tính v bằng m/s; phân biệt tốc độ truyền sóng với tốc độ dao động của phần tử môi trường."},
  {chapter:"Chương · Dao động và sóng",title:"Giao thoa sóng",summary:"Điều kiện hai nguồn kết hợp và vị trí cực đại, cực tiểu.",body:[["Điều kiện giao thoa","Hai nguồn cần kết hợp: cùng tần số và có độ lệch pha không đổi theo thời gian."],["Hai nguồn cùng pha","Cực đại khi hiệu đường đi Δd = kλ; cực tiểu khi Δd = (k + 1/2)λ, với k là số nguyên."],["Cách làm bài","Tính Δd = |d₂ − d₁|, sau đó đối chiếu điều kiện cực đại/cực tiểu để xác định k hoặc đại lượng cần tìm."]],formula:"Cực đại: |d₂ − d₁| = kλ     |     Cực tiểu: |d₂ − d₁| = (k + 1/2)λ",remember:"Đếm số dãy cực đại giữa M và đường trung trực cần xét thứ tự các giá trị k, tránh nhầm k = 0."}
 ],
 "toan":[
  {chapter:"Chương · Hàm số và giới hạn",title:"Giới hạn của hàm số",summary:"Khái niệm giới hạn, quy tắc tính và các dạng vô định thường gặp.",body:[["Ý nghĩa","lim f(x) khi x tiến tới a mô tả giá trị mà f(x) tiến gần tới, không nhất thiết bằng f(a)."],["Quy tắc cơ bản","Có thể thay trực tiếp nếu biểu thức liên tục tại điểm xét và phép tính xác định. Nếu xuất hiện dạng 0/0, cần biến đổi trước."],["Phương pháp liên hợp","Với biểu thức chứa căn, nhân cả tử và mẫu với biểu thức liên hợp để dùng hằng đẳng thức A² − B². Sau đó rút gọn nhân tử chung."]],formula:"(√A − √B)(√A + √B) = A − B",remember:"Không kết luận giới hạn bằng cách thay trực tiếp khi nhận được dạng 0/0."}
 ],
 "tieng-anh":[
  {chapter:"Grammar · Tenses",title:"Past Simple & Present Perfect",summary:"Phân biệt quá khứ đơn và hiện tại hoàn thành.",body:[["Past Simple","Diễn tả hành động đã xảy ra và kết thúc trong quá khứ, thường có mốc thời gian xác định. Cấu trúc: S + V2/ed."],["Present Perfect","Diễn tả trải nghiệm, kết quả hiện tại hoặc hành động bắt đầu trong quá khứ còn liên quan đến hiện tại. Cấu trúc: S + have/has + V3/ed."],["Dấu hiệu","Past Simple thường đi với yesterday, last…, ago. Present Perfect thường đi với since, for, already, yet, ever, never."]],formula:"Past Simple: S + V2/ed     |     Present Perfect: S + have/has + V3",remember:"Không dùng Present Perfect với mốc thời gian quá khứ đã kết thúc như yesterday hoặc in 2020."}
 ],
 "cong-nghe":[
  {chapter:"Chương · Cơ khí chế tạo",title:"Vật liệu cơ khí",summary:"Phân loại và các tính chất cơ bản của vật liệu.",body:[["Phân loại","Vật liệu cơ khí có thể chia thành kim loại, hợp kim, vật liệu phi kim và vật liệu mới tùy đặc điểm, thành phần và ứng dụng."],["Tính chất cơ học","Gồm độ bền, độ cứng, độ dẻo và khả năng chịu tải. Đây là cơ sở lựa chọn vật liệu theo điều kiện làm việc."],["Tính công nghệ","Thể hiện khả năng gia công như đúc, hàn, rèn hoặc cắt gọt. Mỗi vật liệu có mức độ phù hợp khác nhau với từng phương pháp."]],remember:"Chọn vật liệu cần xét đồng thời yêu cầu sử dụng, tính chất, khả năng gia công và giá thành."}
 ],
 "ngu-van":[
  {chapter:"Đọc hiểu văn bản",title:"Cách phân tích một bài thơ",summary:"Nhận diện chủ thể trữ tình, hình ảnh, mạch cảm xúc và biện pháp nghệ thuật.",body:[["Đọc và xác định","Xác định thể thơ, nhân vật trữ tình, đối tượng trữ tình và hoàn cảnh/mạch cảm xúc chính."],["Phân tích nội dung","Chọn hình ảnh, từ ngữ tiêu biểu; giải thích ý nghĩa trong ngữ cảnh và liên hệ với cảm xúc, tư tưởng của bài thơ."],["Phân tích nghệ thuật","Nhận xét tác dụng của nhịp, vần, giọng điệu, từ láy, ẩn dụ, so sánh… gắn trực tiếp với nội dung."]],remember:"Không chỉ gọi tên biện pháp tu từ; cần nêu tác dụng cụ thể đối với hình ảnh, cảm xúc hoặc thông điệp."}
 ]
};
let initialized = false;
const $ = selector => document.querySelector(selector);
function esc(value = "") { return String(value).replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char])); }
function getFilteredLessons() {
  const grade=$("#lessonGrade").value, subject=$("#lessonSubject").value, keyword=$("#lessonSearch").value.trim().toLocaleLowerCase("vi");
  if (grade !== "11") return [];
  return (DATA[subject] || []).filter(item => !keyword || (item.title+" "+item.summary+" "+item.chapter).toLocaleLowerCase("vi").includes(keyword));
}
function renderLessonList() {
  const rows=getFilteredLessons(), list=$("#lessonList");
  if (!rows.length) {
    list.innerHTML=$("#lessonGrade").value!=="11" ? '<div class="lesson-empty">Kho bài học lớp này đang được chuẩn bị.</div>' : '<div class="lesson-empty">Chưa có bài phù hợp với bộ lọc. Nội dung môn này sẽ được bổ sung theo từng đợt.</div>';
    $("#lessonReader").innerHTML='<div class="empty-state"><div class="empty-illustration">📚</div><h3>Chọn một bài để bắt đầu</h3><p>Chọn bài trong mục lục để xem lý thuyết và phần ghi nhớ.</p></div>'; return;
  }
  list.innerHTML=rows.map((item,index)=>{
    const chapter=(index===0||rows[index-1].chapter!==item.chapter)?'<div class="lesson-chapter">'+esc(item.chapter)+'</div>':"";
    return chapter+'<button class="lesson-item" type="button" data-lesson-index="'+index+'">'+esc(item.title)+'<br><span class="subtle-text">'+esc(item.summary)+'</span></button>';
  }).join("");
  $("#lessonReader").innerHTML='<div class="empty-state"><div class="empty-illustration">📚</div><h3>Chọn một bài để bắt đầu</h3><p>Chọn bài trong mục lục để xem lý thuyết và phần ghi nhớ.</p></div>';
}
function showLesson(index) {
  const item=getFilteredLessons()[index]; if(!item)return;
  const subject=SUBJECTS.find(entry=>entry[0]===$("#lessonSubject").value);
  const sections=item.body.map((section,i)=>'<h3>'+(i+1)+'. '+esc(section[0])+'</h3><p>'+esc(section[1])+'</p>').join("");
  const formula=item.formula?'<div class="lesson-equation">'+esc(item.formula)+'</div>':"";
  $("#lessonReader").innerHTML='<div class="lesson-meta"><span class="lesson-tag">Lớp 11</span><span class="lesson-tag">'+esc(BOOKS[$("#lessonBook").value])+'</span><span class="lesson-tag">'+esc(subject?subject[1]:"")+'</span></div><span class="eyebrow muted">'+esc(item.chapter)+'</span><h2>'+esc(item.title)+'</h2><p>'+esc(item.summary)+'</p>'+sections+formula+'<div class="lesson-callout"><strong>✦ GHI NHỚ</strong><p>'+esc(item.remember)+'</p></div><p class="subtle-text">Bài học được biên soạn tóm lược để hỗ trợ ôn tập; hãy đối chiếu SGK và hướng dẫn của giáo viên khi cần.</p>';
  $("#lessonList").querySelectorAll(".lesson-item").forEach((button,i)=>button.classList.toggle("active",i===index));
}
export function initLessons() {
  if(initialized)return;
  const subjectSelect=$("#lessonSubject"), list=$("#lessonList"); if(!subjectSelect||!list)return;
  initialized=true;
  subjectSelect.innerHTML=SUBJECTS.map(subject=>'<option value="'+esc(subject[0])+'">'+esc(subject[1])+'</option>').join("");
  subjectSelect.value="hoa-hoc";
  ["lessonGrade","lessonBook","lessonSubject"].forEach(id=>$("#"+id).addEventListener("change",renderLessonList));
  $("#lessonSearch").addEventListener("input",renderLessonList);
  list.addEventListener("click",event=>{const button=event.target.closest("[data-lesson-index]");if(button)showLesson(Number(button.dataset.lessonIndex));});
  renderLessonList();
}
