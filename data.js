// Dữ liệu Đề cương Ôn tập Cuối kì I - Địa Lí 10
// Chủ đề: 'khiquyen' (Khí quyển), 'thuyquyen' (Thủy quyển), 'sinhquyen' (Sinh quyển)
// Mức độ: 'biet' (Nhận biết), 'hieu' (Thông hiểu), 'vd' (Vận dụng)

const TOPICS = {
  khiquyen: { label: 'Khí quyển', color: '#0284c7', bg: '#e0f2fe' },
  thuyquyen: { label: 'Thủy quyển', color: '#0d9488', bg: '#ccfbf1' },
  sinhquyen: { label: 'Sinh quyển', color: '#16a34a', bg: '#dcfce7' }
};

const LEVELS = {
  biet: { label: 'Nhận biết', color: '#475569', bg: '#f1f5f9' },
  hieu: { label: 'Thông hiểu', color: '#b45309', bg: '#fef3c7' },
  vd: { label: 'Vận dụng', color: '#7c3aed', bg: '#ede9fe' }
};

const MCQ_QUESTIONS = [
  {
    id: 30,
    topic: 'khiquyen',
    level: 'hieu',
    question: 'Yếu tố nào góp phần làm nhiệt độ trung bình năm của bán cầu Nam thấp hơn bán cầu Bắc?',
    options: [
      'A. Bán cầu Nam có diện tích lục địa lớn hơn.',
      'B. Bán cầu Nam nhận góc chiếu Mặt Trời nhỏ hơn ở mọi vĩ độ.',
      'C. Bán cầu Nam có diện tích đại dương lớn và châu Nam Cực băng giá.',
      'D. Bán cầu Nam luôn có thời gian chiếu sáng ngắn hơn.'
    ],
    answer: 'C',
    explanation: 'Bán cầu Nam có diện tích đại dương lớn hơn và châu Nam Cực rất lạnh, góp phần làm nhiệt độ trung bình thấp hơn. Không thể nói bán cầu Nam luôn nhận góc chiếu nhỏ hoặc ít giờ chiếu sáng hơn.'
  },
  {
    id: 31,
    topic: 'khiquyen',
    level: 'biet',
    question: 'Với các điều kiện khác như nhau, nhân tố nào trực tiếp quyết định cường độ bức xạ Mặt Trời nhận được trên một đơn vị diện tích mặt đất?',
    options: [
      'A. góc chiếu của tia bức xạ mặt trời.',
      'B. tính chất của bề mặt đệm.',
      'C. màu sắc của đất.',
      'D. độ mặn của nước biển.'
    ],
    answer: 'A',
    explanation: 'Khi góc chiếu lớn, cùng một chùm tia tập trung trên diện tích nhỏ nên cường độ bức xạ trên một đơn vị diện tích lớn hơn. Góc chiếu nhỏ thì ngược lại.'
  },
  {
    id: 32,
    topic: 'khiquyen',
    level: 'biet',
    question: 'Trong tầng đối lưu, càng lên cao nhiệt độ nhìn chung càng giảm vì',
    options: [
      'A. không khí được mặt đất cung cấp nhiệt và khi lên cao không khí giãn nở, lạnh đi.',
      'B. không khí càng loãng, bức xạ mặt đất càng mạnh.',
      'C. mật độ khí càng đậm, bức xạ mặt đất càng yếu.',
      'D. bức xạ mặt đất càng mạnh, mật độ khí càng đậm.'
    ],
    answer: 'A',
    explanation: 'Trong tầng đối lưu, không khí được làm nóng từ mặt đất; khi lên cao áp suất giảm, không khí giãn nở và lạnh đi. Nhiệt độ nhìn chung giảm theo độ cao.'
  },
  {
    id: 33,
    topic: 'khiquyen',
    level: 'biet',
    question: 'Phát biểu nào sau đây đúng với sự thay đổi của khí áp?',
    options: [
      'A. Không khí càng loãng, khí áp giảm.',
      'B. Độ ẩm tuyệt đối lên cao, khí áp tăng.',
      'C. Tỉ trọng không khí giảm, khí áp tăng.',
      'D. Không khí càng khô, khí áp giảm.'
    ],
    answer: 'A',
    explanation: 'Khí áp là sức ép của cột không khí lên bề mặt. Không khí càng loãng, khối lượng cột khí càng nhỏ, khí áp thường giảm.'
  },
  {
    id: 34,
    topic: 'khiquyen',
    level: 'biet',
    question: 'Một trong những đặc điểm của gió mùa là',
    options: [
      'A. hướng và tính chất gió thay đổi theo mùa.',
      'B. tính chất và hướng gió không đổi theo mùa.',
      'C. nhiệt độ các mùa giống nhau.',
      'D. độ ẩm các mùa tương tự nhau.'
    ],
    answer: 'A',
    explanation: 'Gió mùa đổi hướng theo mùa, kéo theo sự thay đổi tính chất nóng/lạnh, khô/ẩm do nguồn gốc khối khí thay đổi.'
  },
  {
    id: 35,
    topic: 'khiquyen',
    level: 'biet',
    question: 'Những địa điểm nào sau đây thường có mưa nhiều?',
    options: [
      'A. Nơi ở rất sâu giữa lục địa, nơi có áp thấp.',
      'B. Miền có gió Mậu dịch thổi, nơi có áp thấp.',
      'C. Miền có gió thổi theo mùa, nơi có áp thấp.',
      'D. Nơi dòng biển lạnh đi qua, nơi có áp thấp.'
    ],
    answer: 'C',
    explanation: 'Áp thấp làm không khí bốc lên, lạnh đi, dễ ngưng tụ; gió mùa ẩm từ biển vào đem hơi nước gây mưa nhiều.'
  },
  {
    id: 36,
    topic: 'khiquyen',
    level: 'biet',
    question: 'Những địa điểm nào sau đây thường có mưa ít?',
    options: [
      'A. Khu vực khí áp thấp, nơi có frông hoạt động.',
      'B. Nơi có dải hội tụ nhiệt đới, khu vực áp cao.',
      'C. Sườn núi khuất gió, nơi có dòng biển lạnh.',
      'D. Miền có gió mùa, nơi có gió luôn thổi đến.'
    ],
    answer: 'C',
    explanation: 'Ở sườn khuất gió, không khí hạ xuống nóng và khô hơn; dòng biển lạnh làm giảm bốc hơi và hạn chế sự đối lưu, nên thường ít mưa.'
  },
  {
    id: 37,
    topic: 'khiquyen',
    level: 'biet',
    question: 'Các nhân tố làm cho vùng Xích đạo có mưa rất nhiều là',
    options: [
      'A. dải hội tụ nhiệt đới, frông nóng, gió Mậu dịch.',
      'B. áp thấp, dải hội tụ nhiệt đới, dòng biển nóng.',
      'C. áp thấp, dải hội tụ nhiệt đới, dòng biển lạnh.',
      'D. dải hội tụ nhiệt đới, các núi cao, gió Mậu dịch.'
    ],
    answer: 'B',
    explanation: 'Xích đạo có áp thấp, hội tụ gió, đối lưu mạnh; ở các vùng biển có dòng biển nóng, hơi nước dồi dào. Các yếu tố này làm mưa nhiều.'
  },
  {
    id: 38,
    topic: 'khiquyen',
    level: 'biet',
    question: 'Vùng chí tuyến có mưa tương đối ít, chủ yếu là do',
    options: [
      'A. có gió thường xuyên và gió mùa thổi đến.',
      'B. có nhiều khu vực địa hình núi cao đồ sộ.',
      'C. các khu khí áp cao hoạt động quanh năm.',
      'D. các dòng biển lạnh ở cả hai bờ đại dương.'
    ],
    answer: 'C',
    explanation: 'Các đai áp cao cận chí tuyến có không khí hạ xuống, bị nén và nóng lên, khó ngưng tụ thành mây, nên mưa ít.'
  },
  {
    id: 39,
    topic: 'khiquyen',
    level: 'vd',
    question: 'Giả sử chân núi ở độ cao 0 m có nhiệt độ 32°C. Biết trung bình lên cao 100 m nhiệt độ giảm 0,6°C. Nhiệt độ ở đỉnh núi cao 2500 m là:',
    options: [
      'A. 10°C.',
      'B. 17°C.',
      'C. 19°C.',
      'D. 20°C.'
    ],
    answer: 'B',
    explanation: 'Chênh lệch độ cao là 2500 m. Nhiệt độ giảm: 2500 : 100 × 0,6 = 15°C. Nhiệt độ đỉnh núi: 32 − 15 = 17°C.'
  },
  {
    id: 40,
    topic: 'khiquyen',
    level: 'vd',
    question: 'Cho bảng số liệu: Sự thay đổi của biên độ nhiệt độ năm theo vĩ độ địa lí trên Trái Đất (°C). Nhận xét nào sau đây đúng về thay đổi biên độ nhiệt độ năm theo vĩ độ địa lí?',
    table: {
      headers: ['Vĩ độ', '0°', '20°', '30°', '40°', '50°', '60°', '70°', '80°'],
      rows: [
        ['Bán cầu Bắc', '1,8', '7,4', '13,3', '17,7', '23,8', '29,0', '32,2', '31,0'],
        ['Bán cầu Nam', '1,8', '5,9', '7,0', '4,9', '4,3', '11,8', '19,5', '28,7']
      ]
    },
    options: [
      'A. Nhìn chung, càng lên vĩ độ cao, biên độ nhiệt độ năm càng lớn.',
      'B. Càng về ở xích đạo, biên độ nhiệt độ năm càng tăng.',
      'C. Biên độ nhiệt năm ở các vĩ độ bán cầu Bắc nhỏ hơn bán cầu Nam.',
      'D. Biên độ nhiệt năm ở vĩ độ thấp lớn hơn ở vĩ độ cao.'
    ],
    answer: 'A',
    explanation: 'Nhìn chung từ xích đạo lên vĩ độ cao, sự chênh lệch bức xạ và thời gian chiếu sáng giữa các mùa tăng, làm biên độ nhiệt năm lớn hơn. Bảng có vài đoạn giảm cục bộ nên không được nói tăng liên tục.'
  },
  {
    id: 41,
    topic: 'khiquyen',
    level: 'hieu',
    question: 'Những khu vực có lượng mưa lớn ở nước ta như Móng Cái, Huế… chủ yếu do ảnh hưởng của',
    options: [
      'A. địa hình và gió mùa.',
      'B. áp cao và vị trí giáp biển.',
      'C. gió Tây ôn đới và vị trí.',
      'D. gió đất, gió biển và địa hình.'
    ],
    answer: 'A',
    explanation: 'Móng Cái, Huế chịu ảnh hưởng của gió mùa mang hơi ẩm và địa hình đón gió, làm không khí bị đẩy lên cao, gây mưa nhiều.'
  },
  {
    id: 42,
    topic: 'khiquyen',
    level: 'vd',
    question: 'Hai chân núi cùng ở độ cao 0 m. Nhiệt độ chân sườn đón gió ẩm là 25°C, chân sườn khuất gió là 35°C. Biết không khí ẩm lên cao 100 m giảm 0,6°C, không khí khô xuống 100 m tăng 1°C. Độ cao ngọn núi là:',
    options: [
      'A. 2000m.',
      'B. 2500m.',
      'C. 3000m.',
      'D. 3500m.'
    ],
    answer: 'B',
    explanation: 'Mỗi 100 m, sườn đón gió giảm 0,6°C, sườn khuất gió tăng 1°C. Hai chân núi cùng độ cao nên chênh 0,4°C/100 m. Độ cao: (35 − 25) : 0,4 × 100 = 2500 m.'
  },
  {
    id: 43,
    topic: 'khiquyen',
    level: 'biet',
    question: 'Không khí khô khi từ đỉnh núi xuống chân núi, trung bình 100 m tăng',
    options: [
      'A. 0,6°C.',
      'B. 0,8°C.',
      'C. 1,0°C.',
      'D. 1,2°C.'
    ],
    answer: 'C',
    explanation: 'Khi không khí khô hạ xuống, nó bị nén và nóng lên, theo quy ước bài tập tăng 1°C/100 m.'
  },
  {
    id: 44,
    topic: 'khiquyen',
    level: 'biet',
    question: 'Không khí ẩm khi từ chân núi lên đỉnh núi, trung bình 100 m giảm',
    options: [
      'A. 0,6°C.',
      'B. 0,8°C.',
      'C. 1,0°C.',
      'D. 1,2°C.'
    ],
    answer: 'A',
    explanation: 'Không khí ẩm bão hoà khi lên cao giảm nhiệt trung bình 0,6°C/100 m trong mô hình bài tập; thực tế suất giảm thay đổi theo độ ẩm.'
  },
  {
    id: 45,
    topic: 'khiquyen',
    level: 'vd',
    question: 'Không khí khô ở độ cao 2500 m có nhiệt độ 13°C. Khi hạ xuống độ cao 300 m, nhiệt độ là bao nhiêu? Biết cứ xuống 100 m nhiệt độ tăng 1°C.',
    options: [
      'A. 31°C.',
      'B. 33°C.',
      'C. 35°C.',
      'D. 37°C.'
    ],
    answer: 'C',
    explanation: 'Chênh cao: 2500 − 300 = 2200 m. Nhiệt độ tăng 2200 : 100 × 1 = 22°C. Nhiệt độ tại 300 m là 13 + 22 = 35°C.'
  },
  {
    id: 46,
    topic: 'khiquyen',
    level: 'hieu',
    question: 'Vùng Bắc Trung Bộ nước ta, sườn đông dãy Trường Sơn có gió phơn (gió Lào) khô nóng chủ yếu do nguyên nhân nào sau đây?',
    options: [
      'A. Có khí áp cao.',
      'B. Có gió khô Tây Nam thổi đến.',
      'C. Có gió Mậu Dịch thổi đến.',
      'D. Do ảnh hưởng của địa hình chắn gió.'
    ],
    answer: 'D',
    explanation: 'Khối khí vượt Trường Sơn mất bớt hơi ẩm ở sườn tây, khi xuống sườn đông bị nén và nóng lên, tạo gió phơn khô nóng. Địa hình chắn gió là điều kiện quyết định.'
  },
  {
    id: 47,
    topic: 'khiquyen',
    level: 'biet',
    question: 'Hiện tượng mưa ngâu ở nước ta có liên quan đến sự xuất hiện của',
    options: [
      'A. frông cực.',
      'B. frông nóng.',
      'C. frông lạnh.',
      'D. dải hội tụ nhiệt đới.'
    ],
    answer: 'D',
    explanation: 'Dải hội tụ nhiệt đới là nơi các luồng gió hội tụ, không khí bốc lên, gây mưa. Mưa ngâu thường liên quan đến hoạt động của dải hội tụ này.'
  },
  {
    id: 48,
    topic: 'khiquyen',
    level: 'biet',
    question: 'Gió mùa mùa đông điển hình ở Nam Á và Đông Nam Á thường có hướng và tính chất ban đầu như thế nào?',
    options: [
      'A. thổi theo hướng chính bắc, có tính chất lạnh và khô.',
      'B. thổi theo hướng đông bắc, có tính chất lạnh và khô.',
      'C. thổi theo hướng chính bắc, có tính chất lạnh và ẩm.',
      'D. thổi theo hướng tây bắc, có tính chất lạnh và khô.'
    ],
    answer: 'B',
    explanation: 'Gió mùa mùa đông điển hình bắt nguồn từ áp cao trên lục địa châu Á, thổi chủ yếu hướng đông bắc, ban đầu lạnh và khô. Khi đi qua biển có thể biến tính ẩm.'
  },
  {
    id: 49,
    topic: 'khiquyen',
    level: 'biet',
    question: 'Khu vực chịu nhiều ảnh hưởng nhất của gió phơn ở nước ta là',
    options: [
      'A. Bắc Trung Bộ.',
      'B. Duyên hải Nam Trung Bộ.',
      'C. Tây Nguyên.',
      'D. Tây Bắc.'
    ],
    answer: 'A',
    explanation: 'Bắc Trung Bộ nằm phía đông dãy Trường Sơn Bắc, chịu tác động rõ của gió phơn tây nam trong mùa hạ.'
  },
  {
    id: 50,
    topic: 'khiquyen',
    level: 'vd',
    question: 'Theo Hình 3 dưới đây, nhận xét nào đúng về sự thay đổi nhiệt độ và độ ẩm trong hoạt động của gió phơn?',
    image: 'assets/image1.png',
    imageCaption: 'Hình 3. Gió phơn',
    options: [
      'A. Cứ lên cao 100 m, không khí ẩm giảm 1°C.',
      'B. Ở sườn núi đón gió có không khí khô nóng.',
      'C. Sườn khuất gió khô nóng hơn sườn đón gió.',
      'D. Có lượng mưa lớn xảy ra ở sườn khuất gió.'
    ],
    answer: 'C',
    explanation: 'Hình cho thấy không khí lên sườn đón gió lạnh đi và gây mưa; xuống sườn khuất gió, không khí nóng lên nhanh hơn và khô hơn. Chân sườn đông 32°C, chân sườn tây 22°C.'
  },
  {
    id: 51,
    topic: 'khiquyen',
    level: 'hieu',
    question: 'Vào mùa Thu - Đông ở dãy Trường Sơn nước ta, sườn có mưa nhiều là',
    options: [
      'A. Trường Sơn Đông.',
      'B. Trường Sơn Tây.',
      'C. cả hai sườn đều mưa nhiều.',
      'D. không có sườn nào.'
    ],
    answer: 'A',
    explanation: 'Thu – đông, gió đông bắc từ biển thổi vào, kết hợp địa hình Trường Sơn Đông đón gió gây mưa; sườn tây khuất gió hơn.'
  },
  {
    id: 52,
    topic: 'khiquyen',
    level: 'biet',
    question: 'Nguyên nhân hình thành gió mùa chủ yếu là do',
    options: [
      'A. sự nóng lên hoặc lạnh đi không đều giữa lục địa và đại dương theo mùa.',
      'B. sự phân bố các vành đai áp xen kẽ và đối xứng nhau qua áp thấp xích đạo.',
      'C. sự thay đổi độ mặn của nước biển theo mùa.',
      'D. hoạt động của gió kết hợp với độ cao, độ dốc và hướng sườn núi theo mùa.'
    ],
    answer: 'A',
    explanation: 'Lục địa và đại dương nóng, lạnh không đều theo mùa tạo chênh lệch khí áp, làm gió đổi hướng theo mùa. Sự dịch chuyển đai khí áp cũng góp phần hình thành gió mùa.'
  },
  {
    id: 53,
    topic: 'khiquyen',
    level: 'vd',
    question: 'Cho bảng số liệu: NHIỆT ĐỘ TRUNG BÌNH NĂM VÀ BIÊN ĐỘ NHIỆT ĐỘ NĂM THEO VĨ ĐỘ Ở BÁN CẦU BẮC (Đơn vị: °C). Căn cứ bảng số liệu, nhận xét nào sau đây đúng về sự thay đổi nhiệt độ trung bình năm và biên độ nhiệt độ năm từ vĩ độ thấp đến vĩ độ cao ở bán cầu Bắc?',
    table: {
      headers: ['Vĩ độ', '0°', '20°', '30°', '40°', '50°'],
      rows: [
        ['Nhiệt độ trung bình năm', '24,5', '25,0', '20,4', '14,0', '5,4'],
        ['Biên độ nhiệt độ năm', '1,8', '7,4', '13,3', '17,7', '23,3']
      ]
    },
    options: [
      'A. Nhiệt độ trung bình năm nhìn chung giảm, biên độ nhiệt độ năm tăng.',
      'B. Nhiệt độ trung bình năm tăng, biên độ nhiệt độ năm giảm.',
      'C. Nhiệt độ trung bình năm giảm, biên độ nhiệt độ năm giảm.',
      'D. Nhiệt độ trung bình năm tăng, biên độ nhiệt độ năm tăng.'
    ],
    answer: 'A',
    explanation: 'Từ 0° đến 50°, nhiệt độ trung bình từ 24,5 xuống 5,4°C (có tăng nhẹ ở 20°); biên độ tăng từ 1,8 lên 23,3°C. Do đó xu hướng chung là nhiệt độ giảm, biên độ tăng.'
  },
  {
    id: 54,
    topic: 'khiquyen',
    level: 'vd',
    question: 'Cho bảng số liệu: NHIỆT ĐỘ KHÔNG KHÍ TRUNG BÌNH THÁNG I TẠI MỘT SỐ ĐỊA ĐIỂM TRÊN THẾ GIỚI (Đơn vị: °C). Căn cứ bảng số liệu, địa điểm nào sau đây có nhiệt độ trung bình tháng I thấp nhất?',
    table: {
      headers: ['Địa điểm', 'Bret', 'Muy-nich', 'Bra-ti-xla-va', 'Đô-net'],
      rows: [['Nhiệt độ (°C)', '6,9', '0,5', '-1', '4,3']],
      source: 'SGK Địa lí 10, trang 27, NXB ĐHSP, 2022'
    },
    options: [
      'A. Bret.',
      'B. Muy-nich.',
      'C. Bra-ti-xla-va.',
      'D. Đô-net.'
    ],
    answer: 'C',
    explanation: 'So sánh bốn số 6,9; 0,5; −1; 4,3°C: −1°C nhỏ nhất, tại Bra-ti-xla-va.'
  },
  {
    id: 55,
    topic: 'thuyquyen',
    level: 'biet',
    question: 'Nguồn gốc hình thành băng hà là do',
    options: [
      'A. nhiệt độ hạ thấp ở những nơi núi cao có nguồn nước ngọt.',
      'B. tuyết rơi trong thời gian dài, nhiệt độ thấp không ổn định.',
      'C. tuyết rơi ở nhiệt độ thấp, tích tụ và nén chặt thời gian dài.',
      'D. nước ngọt gặp nhiệt độ rất thấp, tích tụ trong nhiều năm.'
    ],
    answer: 'C',
    explanation: 'Băng hà hình thành khi tuyết tích tụ nhiều năm ở nơi đủ lạnh, bị nén chặt, kết tinh lại thành băng.'
  },
  {
    id: 56,
    topic: 'thuyquyen',
    level: 'biet',
    question: 'Sự hình thành nước ngầm ngọt trên lục địa chủ yếu không phụ thuộc vào',
    options: [
      'A. nguồn cung cấp nước mặt.',
      'B. khối lượng lớn nước biển.',
      'C. đặc điểm bề mặt địa hình.',
      'D. sự thấm nước của đất đá.'
    ],
    answer: 'B',
    explanation: 'Nước ngầm ngọt chủ yếu do nước mưa và nước mặt thấm xuống, phụ thuộc địa hình và độ thấm của đất đá. Khối lượng nước biển không phải nhân tố trực tiếp cung cấp nước ngầm ngọt lục địa.'
  },
  {
    id: 57,
    topic: 'thuyquyen',
    level: 'vd',
    question: 'Giải pháp nào sau đây trực tiếp giúp cộng đồng thay đổi hành vi, nâng cao ý thức bảo vệ nguồn nước ngọt?',
    options: [
      'A. Tuyên truyền, nâng cao nhận thức.',
      'B. Xây dựng hồ chứa nước.',
      'C. Giữ sạch nguồn nước.',
      'D. Xử phạt, khen thưởng.'
    ],
    answer: 'A',
    explanation: 'Tuyên truyền giúp người dân hiểu giá trị nguồn nước, từ đó thay đổi hành vi sử dụng và bảo vệ nguồn nước. Tiết kiệm nước, chống ô nhiễm cũng là những biện pháp quan trọng.'
  },
  {
    id: 58,
    topic: 'thuyquyen',
    level: 'hieu',
    question: 'Ở đồng bằng lòng sông mở rộng hơn ở miền núi chủ yếu là do',
    options: [
      'A. lớp phủ thổ nhưỡng mềm.',
      'B. tốc độ nước chảy nhanh.',
      'C. tổng lưu lượng nước lớn.',
      'D. bề mặt địa hình bằng phẳng.'
    ],
    answer: 'D',
    explanation: 'Đồng bằng có địa hình bằng phẳng, độ dốc nhỏ, dòng chảy chậm và thường uốn khúc, bồi tụ, mở rộng lòng sông.'
  },
  {
    id: 59,
    topic: 'khiquyen',
    level: 'biet',
    question: 'Nơi nào sau đây có nhiều mưa?',
    options: [
      'A. Khu khí áp thấp.',
      'B. Khu khí áp cao.',
      'C. Miền có gió Mậu dịch.',
      'D. Miền có gió Đông cực.'
    ],
    answer: 'A',
    explanation: 'Áp thấp làm không khí hội tụ và bốc lên, lạnh đi và ngưng tụ nếu đủ ẩm, tạo điều kiện mưa nhiều.'
  },
  {
    id: 60,
    topic: 'sinhquyen',
    level: 'vd',
    question: 'Cho bảng số liệu: DIỆN TÍCH RỪNG VÀ TỈ LỆ CHE PHỦ RỪNG CỦA NƯỚC TA GIAI ĐOẠN 2008 - 2021. Theo bảng số liệu, để thể hiện đồng thời diện tích rừng và tỉ lệ che phủ rừng của nước ta giai đoạn 2008 - 2021 theo số liệu tuyệt đối đã cho, dạng biểu đồ nào thích hợp nhất?',
    table: {
      headers: ['Năm', '2008', '2012', '2018', '2021'],
      rows: [
        ['Tổng diện tích (Nghìn ha)', '13 118,8', '13 862,0', '14 491,3', '14 745,2'],
        ['Tỉ lệ che phủ rừng (%)', '38,7', '40,7', '41,7', '42,02']
      ],
      source: 'Quyết định 2860/QĐ-BNN-TCLN (27/7/2022)'
    },
    options: [
      'A. Biểu đồ tròn.',
      'B. Biểu đồ miền.',
      'C. Biểu đồ kết hợp cột và đường.',
      'D. Biểu đồ cột chồng.'
    ],
    answer: 'C',
    explanation: 'Hai đại lượng khác đơn vị: diện tích rừng (nghìn ha) và độ che phủ (%). Dùng cột thể hiện diện tích, đường thể hiện độ che phủ, hai trục tung. Biểu đồ kết hợp là phù hợp nhất.'
  },
  {
    id: 61,
    topic: 'thuyquyen',
    level: 'biet',
    question: 'Ở miền núi, nước sông chảy nhanh hơn đồng bằng là do có',
    options: [
      'A. địa hình phức tạp.',
      'B. nhiều thung lũng.',
      'C. nhiều đỉnh núi cao.',
      'D. địa hình dốc.'
    ],
    answer: 'D',
    explanation: 'Miền núi có độ dốc lớn, nước chảy từ cao xuống thấp với tốc độ nhanh hơn so với đồng bằng.'
  },
  {
    id: 62,
    topic: 'thuyquyen',
    level: 'biet',
    question: 'Nguyên nhân gây ra thuỷ triều là do',
    options: [
      'A. sức hút của Mặt Trăng, Mặt Trời.',
      'B. sức hút của hành tinh ở thiên hà.',
      'C. hoạt động của các dòng biển lớn.',
      'D. hoạt động của núi lửa, động đất.'
    ],
    answer: 'A',
    explanation: 'Thuỷ triều do lực hấp dẫn của Mặt Trăng và Mặt Trời (Mặt Trăng có ảnh hưởng lớn hơn), làm mực nước biển dâng hạ theo chu kì.'
  },
  {
    id: 63,
    topic: 'thuyquyen',
    level: 'biet',
    question: 'Dao động thuỷ triều lớn nhất ở trong trường hợp Mặt Trăng, Mặt Trời, Trái Đất nằm',
    options: [
      'A. vuông góc với nhau.',
      'B. thẳng hàng với nhau.',
      'C. lệch nhau góc 45 độ.',
      'D. lệch nhau góc 60 độ.'
    ],
    answer: 'B',
    explanation: 'Khi Mặt Trời, Trái Đất và Mặt Trăng gần thẳng hàng, tác động gây triều kết hợp, biên độ triều lớn (triều cường).'
  },
  {
    id: 64,
    topic: 'thuyquyen',
    level: 'biet',
    question: 'Dao động thuỷ triều trong tháng lớn nhất vào ngày',
    options: [
      'A. trăng tròn và không trăng.',
      'B. trăng khuyết và không trăng.',
      'C. trăng khuyết và trăng tròn.',
      'D. không trăng và có trăng.'
    ],
    answer: 'A',
    explanation: 'Ngày trăng tròn và ngày không trăng tương ứng với vị trí gần thẳng hàng của ba thiên thể, tạo triều cường.'
  },
  {
    id: 65,
    topic: 'thuyquyen',
    level: 'hieu',
    question: 'Mực nước lũ của các sông ở miền Trung nước ta thường lên rất nhanh do nguyên nhân nào?',
    options: [
      'A. Sông lớn, lòng sông rộng, có nhiều phụ lưu cung cấp nước cho dòng sông chính.',
      'B. Sông nhỏ, dốc, nhiều thác ghềnh.',
      'C. Sông ngắn, dốc, lượng mưa lớn, tập trung trong thời gian ngắn.',
      'D. Sông lớn, lượng mưa lớn kéo dài trong nhiều ngày.'
    ],
    answer: 'C',
    explanation: 'Sông miền Trung ngắn, dốc, lưu vực hẹp; mưa lớn tập trung trong thời gian ngắn làm nước nhanh chóng dồn xuống sông, lũ lên rất nhanh.'
  },
  {
    id: 66,
    topic: 'thuyquyen',
    level: 'vd',
    question: 'Việc trồng rừng phòng hộ ở vùng đầu nguồn sông không nhằm mục đích chủ yếu nào sau đây?',
    options: [
      'A. Chắn gió, bão và ngăn không cho cát bay, cát chảy.',
      'B. Giúp điều hoà dòng chảy cho sông ngòi.',
      'C. Hạn chế tác hại của lũ lên đột ngột trên các sông.',
      'D. Làm giảm sự xâm thực ở miền núi.'
    ],
    answer: 'A',
    explanation: 'Rừng đầu nguồn giữ nước, giảm dòng chảy mặt, xói mòn và lũ đột ngột. Chắn cát bay, cát chảy là vai trò điển hình của rừng phòng hộ ven biển.'
  },
  {
    id: 67,
    topic: 'thuyquyen',
    level: 'hieu',
    question: 'Nguyên nhân nào sau đây là chủ yếu nhất làm cho sông ngòi nước ta có tổng lượng nước lớn?',
    options: [
      'A. Địa hình chủ yếu là đồi núi thấp và lượng mưa lớn.',
      'B. Mưa lớn và nguồn nước từ ngoài lãnh thổ chảy vào.',
      'C. Thảm thực vật có độ che phủ cao và lượng mưa lớn.',
      'D. Lượng mưa lớn trên đồi núi dốc và ít lớp phủ thực vật.'
    ],
    answer: 'B',
    explanation: 'Nước ta có mưa nhiều, đồng thời các hệ thống sông lớn nhận nước từ phần lưu vực ngoài lãnh thổ, làm tổng lượng nước sông lớn.'
  },
  {
    id: 68,
    topic: 'sinhquyen',
    level: 'biet',
    question: 'Hai yếu tố khí hậu ảnh hưởng trực tiếp đến sự hình thành đất là',
    options: [
      'A. lượng mưa và độ ẩm.',
      'B. ánh nắng và nhiệt độ.',
      'C. lượng mưa và sức gió.',
      'D. nhiệt độ và độ ẩm.'
    ],
    answer: 'D',
    explanation: 'Nhiệt độ và độ ẩm chi phối tốc độ phong hoá đá mẹ, hoạt động vi sinh vật và quá trình hình thành mùn.'
  },
  {
    id: 69,
    topic: 'sinhquyen',
    level: 'biet',
    question: 'Trong quá trình hình thành đất, đá mẹ có vai trò',
    options: [
      'A. cung cấp vật chất vô cơ, chi phối thành phần khoáng vật ban đầu của đất.',
      'B. là nguồn cung cấp chủ yếu chất hữu cơ cho đất.',
      'C. bám vào các khe nứt của đá, làm phá hủy đá.',
      'D. phân giải xác sinh vật và tổng hợp thành mùn.'
    ],
    answer: 'A',
    explanation: 'Đá mẹ cung cấp vật chất vô cơ và ảnh hưởng thành phần khoáng vật, tính chất lí – hoá ban đầu của đất. Sinh vật cung cấp chất hữu cơ.'
  },
  {
    id: 70,
    topic: 'thuyquyen',
    level: 'vd',
    question: 'Nguyên nhân chủ yếu làm tăng nguy cơ lũ quét ở miền núi phía Bắc nước ta là gì?',
    options: [
      'A. Mưa lớn tập trung, địa hình dốc, suy giảm lớp phủ thực vật.',
      'B. Địa hình thấp, trũng, có nhiều sông lớn.',
      'C. Địa hình dốc, tầng đất mỏng, ít chất dinh dưỡng.',
      'D. Địa hình thấp, đất phù sa màu mỡ.'
    ],
    answer: 'A',
    explanation: 'Mưa lớn tập trung trên địa hình dốc làm dòng chảy mặt tăng nhanh. Mất rừng làm giảm khả năng giữ nước, tăng nguy cơ lũ quét và xói mòn.'
  },
  {
    id: 71,
    topic: 'sinhquyen',
    level: 'hieu',
    question: 'Trong điều kiện khí hậu nhiệt đới ẩm gió mùa, ở nơi ít bị xói mòn, quá trình hình thành đất thường có đặc điểm nào?',
    options: [
      'A. Phong hoá mạnh, vỏ phong hoá thường dày.',
      'B. Phong hoá yếu, vỏ phong hoá mỏng.',
      'C. Không xảy ra phong hoá hoá học.',
      'D. Đất luôn có độ phì rất cao.'
    ],
    answer: 'A',
    explanation: 'Nhiệt độ cao và độ ẩm lớn thúc đẩy phong hoá hoá học và sinh học. Ở nơi ít bị xói mòn, lớp vỏ phong hoá thường dày. Không đồng nghĩa với mọi tầng đất đều dày hoặc luôn màu mỡ.'
  },
  {
    id: 72,
    topic: 'sinhquyen',
    level: 'biet',
    question: 'Nhân tố quyết định đến sự phân bố của sinh vật là',
    options: [
      'A. địa hình.',
      'B. nguồn nước.',
      'C. khí hậu.',
      'D. đất.'
    ],
    answer: 'C',
    explanation: 'Khí hậu (nhiệt, ánh sáng, nước, độ ẩm) có vai trò quyết định sự phân bố sinh vật trên quy mô lớn vì quy định điều kiện sống của chúng.'
  },
  {
    id: 73,
    topic: 'sinhquyen',
    level: 'biet',
    question: 'Tác động chủ yếu của con người đối với sự phân bố sinh vật là',
    options: [
      'A. thu hẹp diện tích rừng trên bề mặt Trái Đất.',
      'B. thay đổi phạm vi phân bố của cây trồng, vật nuôi.',
      'C. làm tuyệt chủng một số loài động vật, thực vật hoang dã.',
      'D. tạo ra một số loài động, thực vật mới trong quá trình lai tạo.'
    ],
    answer: 'B',
    explanation: 'Con người đưa giống cây, vật nuôi đến các vùng mới, mở rộng hoặc thu hẹp phạm vi phân bố; đồng thời có thể làm suy giảm đa dạng sinh học.'
  },
  {
    id: 74,
    topic: 'sinhquyen',
    level: 'biet',
    question: 'Điều kiện nhiệt, ẩm và nước ở các vùng nào là những môi trường thuận lợi để sinh vật phát triển?',
    options: [
      'A. Nhiệt đới ẩm, cận nhiệt lục địa, ôn đới lạnh, hoang mạc.',
      'B. Xích đạo, nhiệt đới ẩm, cận nhiệt lục địa, ôn đới lạnh ẩm.',
      'C. Nhiệt đới, cận nhiệt ẩm, ôn đới lục địa, cực và gần cực.',
      'D. Xích đạo, nhiệt đới ẩm, cận nhiệt ẩm, ôn đới hải dương.'
    ],
    answer: 'D',
    explanation: 'Các môi trường xích đạo, nhiệt đới ẩm, cận nhiệt ẩm và ôn đới hải dương có độ ẩm và nguồn nước tương đối thuận lợi cho nhiều loài sinh vật.'
  },
  {
    id: 75,
    topic: 'sinhquyen',
    level: 'biet',
    question: 'Thực vật có ảnh hưởng tới sự phát triển và phân bố động vật chủ yếu do',
    options: [
      'A. Thực vật là nơi trú ngụ cho nhiều loại động vật.',
      'B. Thực vật là nguồn cung cấp thức ăn cho nhiều loại động vật.',
      'C. Sự phát tán một số loài thực vật mang theo một số loài động vật.',
      'D. Sự phát triển thực vật làm thay đổi môi trường sống của động vật.'
    ],
    answer: 'B',
    explanation: 'Thực vật là nguồn thức ăn trực tiếp hoặc gián tiếp của động vật, vì vậy sự phân bố thực vật ảnh hưởng mạnh tới phân bố động vật.'
  },
  {
    id: 76,
    topic: 'sinhquyen',
    level: 'biet',
    question: 'Các nhân tố nào sau đây có tác động quan trọng nhất đến việc hình thành nên các thành phần chủ yếu của đất?',
    options: [
      'A. Đá mẹ, khí hậu.',
      'B. Khí hậu, sinh vật.',
      'C. Sinh vật, đá mẹ.',
      'D. Địa hình, đá mẹ.'
    ],
    answer: 'C',
    explanation: 'Đá mẹ cung cấp thành phần khoáng (vô cơ), sinh vật cung cấp thành phần hữu cơ và mùn. Đây là hai nguồn vật chất chủ yếu tạo đất.'
  },
  {
    id: 77,
    topic: 'sinhquyen',
    level: 'biet',
    question: 'Phát biểu nào sau đây đúng với hoạt động của các nhân tố hình thành đất?',
    options: [
      'A. Không đồng thời tác động.',
      'B. Tác động theo các thứ tự.',
      'C. Có mối quan hệ với nhau.',
      'D. Không ảnh hưởng nhau.'
    ],
    answer: 'C',
    explanation: 'Các nhân tố hình thành đất tác động đồng thời, liên hệ với nhau. Ví dụ khí hậu tác động lên đá mẹ và sinh vật, từ đó ảnh hưởng đất.'
  },
  {
    id: 78,
    topic: 'sinhquyen',
    level: 'hieu',
    question: 'Dựa vào bảng số liệu: Diện tích rừng và độ che phủ rừng ở nước ta, giai đoạn 1943-2021. Phát biểu nào sau đây đúng với sự biến động diện tích rừng ở nước ta, giai đoạn 1943-2021?',
    table: {
      headers: ['Năm', 'Tổng diện tích rừng (triệu ha)', 'Rừng tự nhiên', 'Rừng trồng', 'Độ che phủ rừng (%)'],
      rows: [
        ['1943', '14,3', '14,3', '0', '43,0'],
        ['2010', '13,4', '10,3', '3,1', '39,5'],
        ['2015', '14,1', '10,2', '3,9', '40,8'],
        ['2021', '14,745', '10,172', '4,573', '42,02']
      ],
      source: 'Năm 2021 theo Quyết định 2860/QĐ-BNN-TCLN (27/7/2022)'
    },
    options: [
      'A. Diện tích rừng qua các năm trên đều tăng.',
      'B. Diện tích rừng trồng liên tục tăng.',
      'C. Tổng diện tích rừng liên tục giảm.',
      'D. Diện tích rừng tự nhiên tăng nhanh nhất.'
    ],
    answer: 'B',
    explanation: 'Rừng trồng tăng qua các mốc: 0 → 3,1 → 3,9 → 4,573 triệu ha. Tổng diện tích giảm rồi tăng; rừng tự nhiên giảm nên A, C, D sai.'
  }
];

const TF_QUESTIONS = [
  {
    id: 8,
    topic: 'thuyquyen',
    context: 'Cho đoạn thông tin: "Sông là dòng chảy thường xuyên, tương đối lớn trên bề mặt lục địa và đảo, được các nguồn nước mưa, nước ngầm, nước băng tuyết tan nuôi dưỡng. Sự thay đổi của lưu lượng nước sông có tính chu kì trong năm gọi là chế độ nước. Chế độ nước chịu ảnh hưởng chủ yếu bởi các đặc điểm địa lí tự nhiên của nguồn cung cấp và bề mặt lưu vực."',
    statements: [
      {
        key: 'a',
        text: 'Trong điều kiện tự nhiên tương tự, lưu vực rộng có thể giúp điều hoà dòng chảy.',
        answer: true,
        explanation: 'Đúng. Nếu các điều kiện khác tương tự, lưu vực rộng có thể nhận nước từ nhiều khu vực, giảm sự tập trung nước quá đột ngột.'
      },
      {
        key: 'b',
        text: 'Nguồn cung cấp chủ yếu từ nước ngầm sẽ có chế độ nước sông ít thay đổi.',
        answer: true,
        explanation: 'Đúng. Nước ngầm bổ sung từ từ cho sông, giúp duy trì dòng chảy cả mùa ít mưa nên chế độ nước ổn định hơn.'
      },
      {
        key: 'c',
        text: 'Rừng cây trong lưu vực sông không ảnh hưởng đến chế độ nước sông.',
        answer: false,
        explanation: 'Sai. Rừng làm tăng thấm, giữ nước và giảm dòng chảy mặt, từ đó điều hoà chế độ nước sông.'
      },
      {
        key: 'd',
        text: 'Chế độ nước của mọi sông ở ôn đới luôn phức tạp hơn mọi sông ở nhiệt đới.',
        answer: false,
        explanation: 'Sai. Chế độ nước phụ thuộc nhiều nhân tố, không thể khẳng định mọi sông ôn đới đều phức tạp hơn mọi sông nhiệt đới.'
      }
    ]
  },
  {
    id: 9,
    topic: 'khiquyen',
    context: 'Cho bảng số liệu: Nhiệt độ trung bình năm và biên độ nhiệt độ năm theo vĩ độ ở bán cầu Nam (Đơn vị: °C)',
    table: {
      headers: ['Vĩ độ', '0°', '20°', '30°', '40°', '50°', '60°', '70°', '80°'],
      rows: [
        ['Nhiệt độ TB năm', '24,5', '24,7', '19,3', '10,4', '5,0', '2,0', '-10,2', '-50,0'],
        ['Biên độ nhiệt độ năm', '1,8', '5,9', '7,0', '4,9', '4,3', '11,8', '19,5', '28,7']
      ]
    },
    statements: [
      {
        key: 'a',
        text: 'Nhiệt độ trung bình năm nhìn chung giảm từ xích đạo về cực.',
        answer: true,
        explanation: 'Đúng. Từ 0° đến 80°, nhiệt độ trung bình năm giảm từ 24,5°C xuống −50°C, dù tại 20° tăng nhẹ lên 24,7°C.'
      },
      {
        key: 'b',
        text: 'Trong bảng, nhiệt độ trung bình năm cao nhất ở vĩ độ 20°.',
        answer: true,
        explanation: 'Đúng. Giá trị lớn nhất trong bảng là 24,7°C, tại 20°.'
      },
      {
        key: 'c',
        text: 'Biên độ nhiệt độ năm nhìn chung tăng từ xích đạo về cực.',
        answer: true,
        explanation: 'Đúng. Biên độ từ 1,8°C ở 0° tăng lên 28,7°C ở 80°; có một số đoạn giảm, vì vậy chỉ là xu hướng chung.'
      },
      {
        key: 'd',
        text: 'Biên độ nhiệt độ năm chỉ phụ thuộc vào góc nhập xạ, không phụ thuộc vào sự phân bố lục địa và đại dương.',
        answer: false,
        explanation: 'Sai. Ngoài góc chiếu, sự thay đổi theo mùa của độ dài ngày, sự phân bố lục địa – đại dương, dòng biển và nhiều nhân tố khác cũng ảnh hưởng biên độ.'
      }
    ]
  },
  {
    id: 10,
    topic: 'khiquyen',
    context: 'Cho đoạn thông tin sau: Khi khối không khí ẩm gặp núi chắn, nó bị đẩy lên cao, giãn nở và lạnh đi, hơi nước có thể ngưng tụ gây mưa ở sườn đón gió. Khi vượt qua đỉnh núi và hạ xuống sườn khuất gió, không khí bị nén, nóng lên và có độ ẩm tương đối thấp, tạo nên gió phơn.',
    statements: [
      {
        key: 'a',
        text: 'Gió phơn thường xuất hiện ở sườn khuất gió của các dãy núi.',
        answer: true,
        explanation: 'Đúng. Gió phơn hình thành khi khối khí vượt qua địa hình chắn gió và hạ xuống sườn khuất gió.'
      },
      {
        key: 'b',
        text: 'Khi có gió phơn, ở cùng độ cao, sườn đón gió thường mát hơn sườn khuất gió.',
        answer: true,
        explanation: 'Đúng. Không khí ẩm lên sườn đón gió giảm nhiệt chậm hơn mức tăng nhiệt của không khí khô khi hạ xuống; cùng độ cao, sườn khuất gió thường nóng hơn.'
      },
      {
        key: 'c',
        text: 'Sườn khuất gió thường ít mưa hơn sườn đón gió khi có gió phơn.',
        answer: true,
        explanation: 'Đúng. Sườn đón gió dễ có mưa; khi qua núi không khí giảm độ ẩm tương đối và ít mưa hơn ở sườn khuất gió.'
      },
      {
        key: 'd',
        text: 'Với cùng điều kiện ban đầu, độ cao hạ xuống càng lớn thì mức tăng nhiệt độ của khối không khí khô càng lớn.',
        answer: true,
        explanation: 'Đúng. Trong mô hình không khí khô xuống 100 m tăng 1°C, độ cao hạ xuống càng lớn, nhiệt độ tăng càng nhiều.'
      }
    ]
  },
  {
    id: 11,
    topic: 'khiquyen',
    context: 'Dựa vào Hình 2 và quy luật nhiệt độ trong tầng đối lưu, xác định các nhận định đúng hoặc sai.',
    image: 'assets/image2.png',
    imageCaption: 'Hình 2. Độ cao ảnh hưởng đến nhiệt độ',
    statements: [
      {
        key: 'a',
        text: 'Càng lên cao nhiệt độ càng tăng.',
        answer: false,
        explanation: 'Sai. Trong tầng đối lưu, nhiệt độ nhìn chung giảm theo độ cao.'
      },
      {
        key: 'b',
        text: 'Càng lên cao nhiệt độ càng giảm.',
        answer: true,
        explanation: 'Đúng. Theo quy ước trung bình trong bài học, lên cao 100 m giảm khoảng 0,6°C.'
      },
      {
        key: 'c',
        text: 'Lên cao 1000 m, tăng thêm 0,6°C.',
        answer: false,
        explanation: 'Sai. Lên cao 1000 m thì giảm khoảng 6°C, không phải tăng 0,6°C.'
      },
      {
        key: 'd',
        text: 'Lên cao 100 m, nhiệt độ trung bình giảm 0,1°C.',
        answer: false,
        explanation: 'Sai. Mức giảm trung bình là khoảng 0,6°C/100 m, không phải 0,1°C/100 m.'
      }
    ]
  },
  {
    id: 12,
    topic: 'thuyquyen',
    context: 'Cho bảng số liệu: Lưu lượng nước trung bình tháng của sông Hồng tại trạm Sơn Tây (Đơn vị: m³/s)',
    table: {
      headers: ['Tháng', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'],
      rows: [['Lưu lượng (m³/s)', '1270', '1070', '910', '1060', '1880', '4660', '7630', '9040', '6580', '4070', '2760', '1690']],
      source: 'Bảng số liệu dùng cho bài tập; giá trị tháng 4 được hiệu chỉnh theo bảng đối chiếu.'
    },
    statements: [
      {
        key: 'a',
        text: 'Chế độ nước của sông Hồng có hai mùa rõ rệt.',
        answer: true,
        explanation: 'Đúng. Tổng 12 giá trị là 42 620 m³/s, trung bình năm là 3551,7 m³/s. Các tháng 6–10 có lưu lượng trên mức trung bình (mùa lũ), các tháng còn lại là mùa cạn.'
      },
      {
        key: 'b',
        text: 'Mùa cạn của sông Hồng tại trạm Sơn Tây kéo dài từ tháng 5 đến tháng 10.',
        answer: false,
        explanation: 'Sai. Mùa cạn kéo dài từ tháng 11 đến tháng 5 năm sau, không phải tháng 5 đến tháng 10.'
      },
      {
        key: 'c',
        text: 'Theo cách tính gần đúng bằng tổng lưu lượng trung bình tháng, mùa lũ chiếm khoảng 75% tổng lưu lượng của 12 tháng.',
        answer: true,
        explanation: 'Đúng. Tổng giá trị tháng 6–10: 4660 + 7630 + 9040 + 6580 + 4070 = 31 980. Tỉ lệ gần đúng: 31 980 : 42 620 × 100 = 75,0%.'
      },
      {
        key: 'd',
        text: 'Sự tác động của địa hình là nguyên nhân chính ảnh hưởng đến chế độ nước sông Hồng.',
        answer: false,
        explanation: 'Sai. Chế độ mưa theo mùa là nhân tố chủ yếu tạo ra mùa lũ và mùa cạn ở sông Hồng; địa hình làm thay đổi tốc độ, mức tập trung nước.'
      }
    ]
  },
  {
    id: 13,
    topic: 'sinhquyen',
    context: 'Dựa vào bảng số liệu diện tích rừng (đơn vị: triệu ha), chọn đúng hoặc sai trong mỗi ý sau:',
    table: {
      headers: ['Năm', '1943', '2010', '2015', '2022'],
      rows: [
        ['Tổng diện tích rừng', '14,3', '13,4', '14,1', '14,8'],
        ['Trong đó: Rừng tự nhiên', '14,3', '10,3', '10,2', '10,2'],
        ['Rừng trồng', '0,0', '3,1', '3,9', '4,6']
      ],
      source: 'Niên giám thống kê Việt Nam các năm'
    },
    statements: [
      {
        key: 'a',
        text: 'Tổng diện tích rừng nước ta tăng liên tục trong cả giai đoạn 1943 – 2022.',
        answer: false,
        explanation: 'Sai. Tổng diện tích giảm từ 14,3 triệu ha năm 1943 xuống 13,4 năm 2010, rồi tăng đến 14,8 năm 2022; không tăng liên tục.'
      },
      {
        key: 'b',
        text: 'Tổng diện tích rừng trồng nước ta có xu hướng tăng.',
        answer: true,
        explanation: 'Đúng. Rừng trồng tăng từ 0 lên 4,6 triệu ha qua các mốc của bảng.'
      },
      {
        key: 'c',
        text: 'Tổng diện tích rừng tăng chủ yếu do tăng diện tích rừng trồng.',
        answer: true,
        explanation: 'Đúng. Rừng tự nhiên giảm so với 1943, rừng trồng tăng và bù đắp phần giảm, khiến tổng diện tích rừng tăng trở lại.'
      },
      {
        key: 'd',
        text: 'Để thể hiện tổng diện tích rừng và hai thành phần của nó qua các năm, biểu đồ cột chồng thích hợp.',
        answer: true,
        explanation: 'Đúng. Cột chồng thể hiện đồng thời tổng và thành phần (rừng tự nhiên, rừng trồng). Chiều cao mỗi cột bằng tổng diện tích, các đoạn cột là từng loại rừng.'
      }
    ]
  }
];

const SHORT_QUESTIONS = [
  {
    id: 1,
    topic: 'khiquyen',
    level: 'vd',
    question: 'Cho bảng số liệu: Nhiệt độ không khí trung bình các tháng trong năm tại Hà Nội năm 2021 (Đơn vị: °C). Căn cứ vào bảng số liệu trên, tính nhiệt độ trung bình năm tại Hà Nội năm 2021 (yêu cầu làm tròn kết quả đến số thập phân thứ nhất của °C).',
    table: {
      headers: ['Tháng', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'],
      rows: [['Nhiệt độ (°C)', '16,9', '20,9', '22,5', '25,6', '29,7', '31,6', '30,8', '30,5', '28,7', '24,6', '22,5', '19,4']]
    },
    parts: [
      { key: 'ans', label: 'Nhiệt độ trung bình năm (°C)', answer: '25,3', unit: '°C', accepted: ['25.3', '25,3'] }
    ],
    explanation: 'Nhiệt độ trung bình năm bằng tổng nhiệt độ trung bình 12 tháng chia 12. Tổng = 303,7°C; 303,7 : 12 = 25,308…°C, làm tròn đến số thập phân thứ nhất là 25,3°C.'
  },
  {
    id: 2,
    topic: 'khiquyen',
    level: 'biet',
    question: 'Tại độ cao 1000 m ở sườn khuất gió, không khí khô có nhiệt độ 15°C. Tính nhiệt độ ở chân núi (0 m), biết cứ xuống 100 m nhiệt độ tăng 1°C.',
    parts: [
      { key: 'ans', label: 'Nhiệt độ ở chân núi (°C)', answer: '25', unit: '°C', accepted: ['25', '25.0', '25,0'] }
    ],
    explanation: 'Hạ từ 1000 m xuống 0 m: chênh 1000 m. Nhiệt độ tăng 1000 : 100 × 1 = 10°C. Nhiệt độ chân núi = 15 + 10 = 25°C.'
  },
  {
    id: 3,
    topic: 'khiquyen',
    level: 'hieu',
    question: 'Tại độ cao 1000 m ở sườn khuất gió, không khí khô có nhiệt độ 34°C. Tính nhiệt độ tại độ cao 2500 m của cùng khối khí, biết khi hạ xuống 100 m nhiệt độ tăng 1°C.',
    parts: [
      { key: 'ans', label: 'Nhiệt độ tại độ cao 2500 m (°C)', answer: '19', unit: '°C', accepted: ['19', '19.0', '19,0'] }
    ],
    explanation: 'Hai độ cao chênh 2500 − 1000 = 1500 m. Theo quy ước khối khí khô, lên cao 100 m giảm 1°C (ngược với khi xuống). Nhiệt độ tại 2500 m = 34 − (1500 : 100 × 1) = 19°C.'
  },
  {
    id: 4,
    topic: 'khiquyen',
    level: 'hieu',
    question: 'Gió ẩm gặp núi, vượt lên cao. Tại độ cao 200 m, nhiệt độ là 30°C. Tính nhiệt độ ở độ cao 2000 m, biết lên cao 100 m nhiệt độ giảm 0,6°C.',
    parts: [
      { key: 'ans', label: 'Nhiệt độ ở độ cao 2000 m (°C)', answer: '19,2', unit: '°C', accepted: ['19.2', '19,2'] }
    ],
    explanation: 'Chênh độ cao = 2000 − 200 = 1800 m. Nhiệt độ giảm 1800 : 100 × 0,6 = 10,8°C. Nhiệt độ tại 2000 m = 30 − 10,8 = 19,2°C.'
  },
  {
    id: 5,
    topic: 'khiquyen',
    level: 'biet',
    question: 'Không khí khô ở độ cao 2000 m có nhiệt độ 19°C. Khi hạ xuống độ cao 200 m, nhiệt độ là bao nhiêu °C? Biết cứ xuống 100 m tăng 1°C (làm tròn đến hàng đơn vị).',
    parts: [
      { key: 'ans', label: 'Nhiệt độ tại độ cao 200 m (°C)', answer: '37', unit: '°C', accepted: ['37', '37.0', '37,0'] }
    ],
    explanation: 'Chênh độ cao = 2000 − 200 = 1800 m. Gió khô hạ xuống làm nhiệt độ tăng 1800 : 100 × 1 = 18°C. Nhiệt độ tại 200 m = 19 + 18 = 37°C.'
  },
  {
    id: 6,
    topic: 'khiquyen',
    level: 'vd',
    question: 'Tính nhiệt độ tại đỉnh núi cao 3100 m và ở độ cao 50 m bên sườn khuất gió. Biết tại sườn đón gió ẩm ở độ cao 100 m, nhiệt độ là 27°C; không khí ẩm lên cao 100 m giảm 0,6°C, không khí khô xuống 100 m tăng 1°C.',
    parts: [
      { key: 'a', label: 'Nhiệt độ tại đỉnh núi 3100 m (°C)', answer: '9', unit: '°C', accepted: ['9', '9.0', '9,0'] },
      { key: 'b', label: 'Nhiệt độ ở độ cao 50 m bên sườn khuất gió (°C)', answer: '39,5', unit: '°C', accepted: ['39.5', '39,5'] }
    ],
    explanation: 'Sườn đón gió: từ 100 m lên 3100 m, nhiệt độ giảm (3100 − 100) : 100 × 0,6 = 18°C → Nhiệt độ đỉnh = 27 − 18 = 9°C. Sườn khuất gió: từ đỉnh xuống 50 m, nhiệt độ tăng (3100 − 50) : 100 × 1 = 30,5°C → Nhiệt độ tại 50 m = 9 + 30,5 = 39,5°C.'
  },
  {
    id: 7,
    topic: 'khiquyen',
    level: 'vd',
    question: 'a) Tính nhiệt độ tại đỉnh núi cao 3500 m và độ cao 200 m bên sườn khuất gió. Biết tại sườn đón gió ẩm ở độ cao 100 m, nhiệt độ là 25°C; không khí ẩm lên cao 100 m giảm 0,6°C, không khí khô xuống 100 m tăng 1°C.\nb) Xét mô hình gió phơn qua đỉnh Phan-xi-păng cao 3143 m. Giả sử chân sườn đón gió ở độ cao 0 m có nhiệt độ 38°C, không khí ẩm lên cao 100 m giảm 0,6°C và không khí khô xuống 100 m tăng 1°C. Tính nhiệt độ trên đỉnh núi (làm tròn đến 0,1°C) và độ cao ở sườn khuất gió có nhiệt độ 38°C (làm tròn đến mét).',
    parts: [
      { key: 'a1', label: 'a) Nhiệt độ tại đỉnh núi 3500 m (°C)', answer: '4,6', unit: '°C', accepted: ['4.6', '4,6'] },
      { key: 'a2', label: 'a) Nhiệt độ ở độ cao 200 m bên sườn khuất gió (°C)', answer: '37,6', unit: '°C', accepted: ['37.6', '37,6'] },
      { key: 'b1', label: 'b) Nhiệt độ trên đỉnh Phan-xi-păng (°C)', answer: '19,1', unit: '°C', accepted: ['19.1', '19,1'] },
      { key: 'b2', label: 'b) Độ cao ở sườn khuất gió có nhiệt độ 38°C (m)', answer: '1257', unit: 'm', accepted: ['1257'] }
    ],
    explanation: 'a) Độ cao tăng 3500 − 100 = 3400 m → Nhiệt độ đỉnh = 25 − (3400 : 100 × 0,6) = 4,6°C. Hạ từ 3500 xuống 200 m, nhiệt độ tăng 3300 : 100 × 1 = 33°C → Nhiệt độ tại 200 m = 4,6 + 33 = 37,6°C.\nb) Nhiệt độ đỉnh = 38 − (3143 : 100 × 0,6) = 19,142°C ≈ 19,1°C. Muốn nhiệt độ trở lại 38°C ở sườn khuất gió cần tăng 38 − 19,142 = 18,858°C, tức hạ xuống 1885,8 m → Độ cao cần tìm = 3143 − 1885,8 = 1257,2 m ≈ 1257 m (không làm tròn trung gian).'
  },
  {
    id: 8,
    topic: 'khiquyen',
    level: 'biet',
    question: 'Cho bảng số liệu: TỔNG SỐ GIỜ NẮNG NĂM 2022 TẠI MỘT SỐ TRẠM. Căn cứ vào bảng số liệu trên, cho biết chênh lệch tổng số giờ nắng giữa địa điểm có số giờ nắng cao nhất và thấp nhất là bao nhiêu giờ (làm tròn đến hàng đơn vị).',
    table: {
      headers: ['Địa điểm', 'Sơn La', 'Đà Nẵng', 'Nha Trang', 'Cà Mau'],
      rows: [['Giờ nắng', '1 961,6', '2 042,8', '2 250,5', '1 780,3']],
      source: 'Niên giám thống kê năm 2022'
    },
    parts: [
      { key: 'ans', label: 'Chênh lệch số giờ nắng (giờ)', answer: '470', unit: 'giờ', accepted: ['470'] }
    ],
    explanation: 'Cao nhất là Nha Trang 2250,5 giờ; thấp nhất là Cà Mau 1780,3 giờ. Chênh lệch = 2250,5 − 1780,3 = 470,2 giờ, làm tròn đến hàng đơn vị là 470 giờ.'
  },
  {
    id: 9,
    topic: 'khiquyen',
    level: 'hieu',
    question: 'Cho bảng số liệu: Nhiệt độ trung bình tháng tại Lạng Sơn năm 2021 (đơn vị: °C). Căn cứ vào bảng số liệu trên, tính biên độ nhiệt năm tại Lạng Sơn (làm tròn đến hàng đơn vị của °C).',
    table: {
      headers: ['Tháng', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'],
      rows: [['Nhiệt độ (°C)', '13,7', '18,7', '22,1', '24,5', '26,7', '26,2', '25,8', '26,0', '24,7', '21,8', '19,0', '15,6']]
    },
    parts: [
      { key: 'ans', label: 'Biên độ nhiệt năm (°C)', answer: '13', unit: '°C', accepted: ['13', '13.0', '13,0'] }
    ],
    explanation: 'Tháng nóng nhất là tháng 5 (26,7°C), tháng lạnh nhất là tháng 1 (13,7°C). Biên độ nhiệt năm = 26,7 − 13,7 = 13°C.'
  },
  {
    id: 10,
    topic: 'khiquyen',
    level: 'vd',
    question: 'Cho bảng số liệu: NHIỆT ĐỘ TRUNG BÌNH CÁC THÁNG NĂM 2021 TẠI TRẠM QUAN TRẮC ĐÀ NẴNG (Đơn vị: °C). Căn cứ vào bảng số liệu trên, tính nhiệt độ trung bình năm tại trạm quan trắc Đà Nẵng (làm tròn kết quả đến hàng đơn vị của °C).',
    table: {
      headers: ['Tháng', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'],
      rows: [['Nhiệt độ (°C)', '20,3', '22,3', '25,8', '27,5', '29,6', '31,1', '30,9', '30,8', '27,8', '26,8', '25,1', '22,4']]
    },
    parts: [
      { key: 'ans', label: 'Nhiệt độ trung bình năm (°C)', answer: '27', unit: '°C', accepted: ['27', '27.0', '27,0'] }
    ],
    explanation: 'Tổng nhiệt độ trung bình 12 tháng là 320,4°C. Nhiệt độ trung bình năm = 320,4 : 12 = 26,7°C; làm tròn đến hàng đơn vị là 27°C.'
  },
  {
    id: 11,
    topic: 'sinhquyen',
    level: 'hieu',
    question: 'Năm 2021, tổng diện tích đất có rừng là 14,745 triệu ha, trong đó rừng tự nhiên là 10,172 triệu ha. Tính tỉ lệ diện tích rừng tự nhiên trong tổng diện tích đất có rừng (làm tròn đến 1 chữ số thập phân của %).',
    parts: [
      { key: 'ans', label: 'Tỉ lệ diện tích rừng tự nhiên (%)', answer: '69,0', unit: '%', accepted: ['69', '69.0', '69,0'] }
    ],
    explanation: 'Tỉ lệ rừng tự nhiên = (10,172 : 14,745) × 100 ≈ 68,986% ≈ 69,0%.'
  },
  {
    id: 12,
    topic: 'sinhquyen',
    level: 'vd',
    question: 'Năm 2021, diện tích đất có rừng đủ tiêu chuẩn tính độ che phủ là 139 231,08 km². Giả sử diện tích tự nhiên dùng trong bài tính là 331 000 km². Tính độ che phủ rừng (làm tròn đến một chữ số thập phân của %).',
    parts: [
      { key: 'ans', label: 'Độ che phủ rừng (%)', answer: '42,1', unit: '%', accepted: ['42.1', '42,1'] }
    ],
    explanation: 'Độ che phủ = (139 231,08 : 331 000) × 100 ≈ 42,06% ≈ 42,1%. (Đây là kết quả theo diện tích tự nhiên giả định đã cho; công bố chính thức năm 2021 là 42,02%.)'
  },
  {
    id: 13,
    topic: 'thuyquyen',
    level: 'vd',
    question: 'Dựa vào bảng số liệu: Tỉ lệ hộ dân được dùng nguồn nước hợp vệ sinh ở nước ta, giai đoạn 2002-2021 (Đơn vị: %). Hãy trả lời các ý a, b, c, d:',
    table: {
      headers: ['Năm', '2002', '2008', '2010', '2016', '2019', '2021'],
      rows: [
        ['Cả nước', '78,1', '92,1', '90,5', '93,4', '95,1', '97,5'],
        ['Thành thị', '92,2', '97,6', '97,7', '99,0', '99,2', '99,7'],
        ['Nông thôn', '73,6', '89,9', '87,4', '90,8', '93,0', '96,2']
      ]
    },
    parts: [
      { key: 'a', label: 'a) Từ năm 2002 đến 2021, tỉ lệ hộ dân cả nước tăng bao nhiêu điểm %?', answer: '19,4', unit: 'điểm %', accepted: ['19.4', '19,4'] },
      { key: 'b', label: 'b) Từ năm 2002 đến 2021, tỉ lệ hộ dân nông thôn tăng bao nhiêu điểm %?', answer: '22,6', unit: 'điểm %', accepted: ['22.6', '22,6'] },
      { key: 'c', label: 'c) Năm 2021, tỉ lệ hộ dân nông thôn thấp hơn thành thị bao nhiêu điểm %?', answer: '3,5', unit: 'điểm %', accepted: ['3.5', '3,5'] },
      { key: 'd', label: 'd) Từ năm 2002 đến 2021, tỉ lệ hộ dân thành thị tăng bao nhiêu điểm %?', answer: '7,5', unit: 'điểm %', accepted: ['7.5', '7,5'] }
    ],
    explanation: 'a) Cả nước: 97,5 − 78,1 = 19,4 điểm phần trăm.\nb) Nông thôn: 96,2 − 73,6 = 22,6 điểm phần trăm.\nc) Thành thị − nông thôn năm 2021: 99,7 − 96,2 = 3,5 điểm phần trăm.\nd) Thành thị: 99,7 − 92,2 = 7,5 điểm phần trăm.\n(Lưu ý: hiệu của hai tỉ lệ phần trăm là điểm phần trăm.)'
  }
];

const ESSAY_QUESTIONS = [
  {
    id: 6,
    topic: 'khiquyen',
    question: 'Phân tích các nhân tố ảnh hưởng đến lượng mưa trên Trái Đất?',
    points: [
      {
        heading: 'Khí áp',
        detail: 'Vùng áp thấp thường có không khí hội tụ, bốc lên, lạnh đi, ngưng tụ hơi nước nên mưa nhiều; vùng áp cao không khí hạ xuống, nóng lên, khó ngưng tụ nên mưa ít.'
      },
      {
        heading: 'Frông và dải hội tụ nhiệt đới',
        detail: 'Nơi hai khối khí gặp nhau, không khí nóng ẩm bị đẩy lên cao gây mưa; dải hội tụ nhiệt đới hoạt động mạnh gây mưa lớn.'
      },
      {
        heading: 'Gió',
        detail: 'Gió từ biển vào mang nhiều hơi nước, gió mùa ẩm gây mưa; gió từ lục địa hoặc gió khô thường ít mưa. Gió Tây ôn đới thổi từ biển vào thường đem mưa.'
      },
      {
        heading: 'Dòng biển',
        detail: 'Dòng biển nóng làm tăng bốc hơi, cung cấp hơi ẩm, thường làm mưa nhiều ở ven biển; dòng biển lạnh làm hạn chế đối lưu và mưa.'
      },
      {
        heading: 'Địa hình',
        detail: 'Sườn đón gió ẩm mưa nhiều do không khí bị đẩy lên cao; sườn khuất gió ít mưa. Trong một giới hạn, mưa thường tăng theo độ cao; lên rất cao, hơi ẩm giảm nên mưa có thể giảm.'
      }
    ]
  },
  {
    id: 7,
    topic: 'khiquyen',
    question: 'Trình bày thời gian hoạt động, nguồn gốc hình thành, hướng và tính chất của gió mùa.',
    points: [
      {
        heading: 'Khái niệm',
        detail: 'Gió mùa là loại gió thổi theo mùa, hướng và tính chất thường thay đổi rõ rệt giữa mùa hạ và mùa đông.'
      },
      {
        heading: 'Nguyên nhân hình thành',
        detail: 'Do sự nóng lên và lạnh đi không đều giữa lục địa với đại dương theo mùa tạo chênh lệch khí áp; sự dịch chuyển của các đai khí áp và tác động của lực Cô-ri-ô-lít cũng ảnh hưởng.'
      },
      {
        heading: 'Gió mùa mùa hạ',
        detail: 'Thường hoạt động khoảng tháng 5–10 (thay đổi theo vùng). Ở Nam Á và Đông Nam Á, lục địa châu Á nóng hơn biển, hình thành áp thấp, gió từ biển vào chủ yếu hướng tây nam (một số khu vực đông nam), nóng ẩm và gây mưa.'
      },
      {
        heading: 'Gió mùa mùa đông',
        detail: 'Thường hoạt động khoảng tháng 11–4 năm sau (tùy khu vực). Lục địa lạnh nhanh hình thành áp cao, gió thổi từ lục địa ra biển chủ yếu hướng đông bắc, ban đầu lạnh khô; khi đi qua biển có thể biến tính trở nên ẩm. (Ở bán cầu Nam mùa ngược với bán cầu Bắc.)'
      }
    ]
  },
  {
    id: 8,
    topic: 'thuyquyen',
    question: 'Phân tích các nhân tố ảnh hưởng tới chế độ nước sông.',
    points: [
      {
        heading: 'Nguồn cấp nước',
        detail: 'Nơi sông chủ yếu nhận nước mưa, mùa lũ thường trùng mùa mưa; sông ở vùng lạnh hoặc núi cao có thể lũ vào mùa xuân – hạ do băng tuyết tan. Nước ngầm giúp bổ sung đều hơn trong năm.'
      },
      {
        heading: 'Địa hình',
        detail: 'Địa hình dốc làm nước tập trung nhanh, lũ lên nhanh; đồng bằng có độ dốc nhỏ, dòng chảy chậm.'
      },
      {
        heading: 'Đất đá và thảm thực vật',
        detail: 'Đất đá dễ thấm và rừng giữ nước làm giảm dòng chảy mặt, tăng thấm, điều hoà dòng chảy; mất rừng làm tăng nguy cơ lũ.'
      },
      {
        heading: 'Hồ, đầm và diện tích lưu vực',
        detail: 'Hồ chứa nước vào mùa mưa và bổ sung vào mùa cạn, giúp điều hoà chế độ nước. Lưu vực rộng có thể nhận nước từ nhiều nguồn, ảnh hưởng thời gian tập trung nước.'
      },
      {
        heading: 'Con người',
        detail: 'Hồ chứa, đập, khai thác nước, chuyển đổi sử dụng đất có thể thay đổi lưu lượng và thời điểm lũ, cạn.'
      }
    ]
  },
  {
    id: 9,
    topic: 'thuyquyen',
    question: 'Trình bày sự chuyển động của dòng biển trên các đại dương.',
    points: [
      {
        heading: 'Khái niệm & nguyên nhân',
        detail: 'Dòng biển là dòng nước chuyển động tương đối ổn định trong biển và đại dương, gồm dòng biển nóng và dòng biển lạnh. Nguyên nhân chủ yếu của dòng biển tầng mặt là các hệ thống gió thường xuyên, đồng thời chịu tác động của lực Cô-ri-ô-lít, hình dạng bờ lục địa và chênh lệch nhiệt độ, độ muối.'
      },
      {
        heading: 'Ở vùng nhiệt đới',
        detail: 'Các dòng biển tạo các vòng hoàn lưu lớn: ở bán cầu Bắc thường theo chiều kim đồng hồ, ở bán cầu Nam thường ngược chiều kim đồng hồ. Dòng nóng thường từ vĩ độ thấp lên vĩ độ cao ở bờ đông lục địa; dòng lạnh thường từ vĩ độ cao về vĩ độ thấp ở bờ tây lục địa.'
      },
      {
        heading: 'Ở vùng ôn đới và vĩ độ cao',
        detail: 'Các dòng biển chịu ảnh hưởng của gió Tây ôn đới, dòng lạnh từ vùng cực và các hoàn lưu đại dương; ở Nam bán cầu có dòng biển vòng quanh châu Nam Cực. Ở Bắc Ấn Độ Dương, dòng biển có thể đổi hướng theo gió mùa.'
      },
      {
        heading: 'Ý nghĩa',
        detail: 'Dòng biển phân phối nhiệt giữa các vùng, ảnh hưởng khí hậu ven biển, sinh vật biển và giao thông vận tải.'
      }
    ]
  },
  {
    id: 10,
    topic: 'sinhquyen',
    question: 'Phân tích các nhân tố ảnh hưởng đến sự phát triển và phân bố sinh vật (khí hậu, đất, địa hình, sinh vật và con người).',
    points: [
      {
        heading: 'Khí hậu',
        detail: 'Nhiệt độ, ánh sáng, nước và độ ẩm ảnh hưởng sinh trưởng và phân bố; khí hậu ấm ẩm thích hợp với nhiều loài, hoang mạc và vùng cực ít loài hơn.'
      },
      {
        heading: 'Đất',
        detail: 'Độ phì, độ ẩm, thành phần đất và độ chua ảnh hưởng trực tiếp đến cây trồng. Ví dụ đất phù sa thích hợp nhiều cây lương thực.'
      },
      {
        heading: 'Địa hình',
        detail: 'Độ cao làm khí hậu thay đổi, tạo các đai sinh vật; hướng sườn ảnh hưởng ánh sáng và độ ẩm, từ đó tạo khác biệt về thảm thực vật.'
      },
      {
        heading: 'Sinh vật',
        detail: 'Các loài phụ thuộc lẫn nhau qua chuỗi thức ăn, cạnh tranh, cộng sinh. Thực vật cung cấp thức ăn và nơi cư trú cho nhiều loài động vật.'
      },
      {
        heading: 'Con người',
        detail: 'Trồng rừng, bảo tồn và đưa giống mới đến nơi khác làm mở rộng phạm vi phân bố; phá rừng, ô nhiễm, săn bắt quá mức làm thu hẹp sinh cảnh và suy giảm đa dạng sinh học.'
      }
    ]
  }
];

const PRACTICE_SKILLS = [
  {
    title: 'Công thức tính nhiệt độ',
    items: [
      'Nhiệt độ trung bình năm = (Tổng nhiệt độ TB 12 tháng) : 12 (°C).',
      'Biên độ nhiệt năm = Nhiệt độ tháng cao nhất − Nhiệt độ tháng thấp nhất (°C).',
      'Không khí ẩm lên cao (sườn đón gió): cứ lên 100 m giảm 0,6°C.',
      'Không khí khô hạ xuống (sườn khuất gió — gió phơn): cứ xuống 100 m tăng 1,0°C.'
    ]
  },
  {
    title: 'Công thức xử lí số liệu rừng & tỉ lệ',
    items: [
      'Tỉ lệ thành phần (%) = (Giá trị thành phần : Tổng giá trị) × 100.',
      'Độ che phủ rừng (%) = (Diện tích rừng đủ tiêu chuẩn : Diện tích tự nhiên) × 100.',
      'Mức tăng/giảm giữa hai tỉ lệ phần trăm tính bằng hiệu số (đơn vị: điểm phần trăm).'
    ]
  },
  {
    title: 'Chọn dạng biểu đồ & Nhận xét bảng số liệu',
    items: [
      'Biểu đồ kết hợp (cột + đường, 2 trục tung): thể hiện đồng thời 2 đại lượng khác đơn vị qua các năm (VD: diện tích rừng & tỉ lệ che phủ rừng).',
      'Biểu đồ cột chồng: thể hiện tổng số và các thành phần bên trong qua các năm (VD: tổng diện tích rừng gồm rừng tự nhiên + rừng trồng).',
      'Khi nhận xét bảng số liệu: nêu xu hướng chung (tăng/giảm, liên tục hay biến động), so sánh giá trị lớn nhất/nhỏ nhất, tính chênh lệch hoặc tốc độ tăng.'
    ]
  }
];

