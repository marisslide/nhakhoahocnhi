import {
  AnimalInfo,
  ArenaQuestion,
  BadgeDef,
  ClinicCase,
  MatchPair,
  PlantInfo,
} from '../types';
import {
  zoneArenaStageImg,
  zoneCreativeWorkshopImg,
  zoneHappyFarmImg,
  zonePlantGardenImg,
  zoneScienceLabImg,
} from '../assets/images';

export const GUIDE_LINES = [
  'Xin chào các nhà khoa học nhí!',
  'Em thử quan sát thật kĩ nhé!',
  'Theo em, cây đang cần điều gì?',
  'Hãy suy nghĩ thêm một chút!',
  'Tuyệt vời! Em đã tìm ra đáp án!',
  'Chúng ta cùng chăm sóc những người bạn nhỏ nhé!',
];

export const BADGES: BadgeDef[] = [
  {
    id: 'mam_xanh',
    title: 'Huy hiệu Mầm Xanh',
    description: 'Hoàn thành khám phá nhu cầu sống của cây trồng',
    color: '#55B85A',
    iconType: 'sprout',
  },
  {
    id: 'ban_tay_cham_soc',
    title: 'Huy hiệu Bàn tay chăm sóc',
    description: 'Giải cứu thành công cây trồng & hoàn thành thử thách',
    color: '#45B7E8',
    iconType: 'hand',
  },
  {
    id: 'nguoi_ban_vat_nuoi',
    title: 'Huy hiệu Người bạn của vật nuôi',
    description: 'Hoàn thành hành trình chăm sóc vật nuôi đúng cách',
    color: '#FF9848',
    iconType: 'animal',
  },
  {
    id: 'nha_khoa_hoc_nhi',
    title: 'Huy hiệu Nhà khoa học nhí',
    description: 'Chinh phục Đấu trường Chăm sóc hoặc hoàn thành cả 5 khu vực',
    color: '#FFD34E',
    iconType: 'scientist',
  },
  {
    id: 'kien_truc_su_su_song',
    title: 'Huy hiệu Người nuôi dưỡng sự sống',
    description: 'Lập và lưu kế hoạch chăm sóc thực tế tại gia đình',
    color: '#A78BFA',
    iconType: 'architect',
  },
];

export const ZONE_CARDS = [
  {
    id: 1 as const,
    screen: 'zone1' as const,
    title: 'KHÁM PHÁ CÂY TRỒNG',
    subtitle: 'Quan sát vườn cây 3D, phòng khám cây xanh và ghép nhu cầu sống.',
    color: '#55B85A',
    image: zonePlantGardenImg,
    activitiesCount: 3,
  },
  {
    id: 2 as const,
    screen: 'zone2' as const,
    title: 'CHĂM SÓC VẬT NUÔI',
    subtitle: 'Thăm trang trại vui vẻ, làm bác sĩ chăm sóc và nối cặp khoa học.',
    color: '#45B7E8',
    image: zoneHappyFarmImg,
    activitiesCount: 3,
  },
  {
    id: 3 as const,
    screen: 'zone3' as const,
    title: 'THỬ THÁCH KHOA HỌC',
    subtitle: 'Vượt 3 cấp độ: Quan sát, Suy luận và Giải quyết vấn đề thực tiễn.',
    color: '#FF9848',
    image: zoneScienceLabImg,
    activitiesCount: 3,
  },
  {
    id: 4 as const,
    screen: 'zone4' as const,
    title: 'ĐẤU TRƯỜNG CHĂM SÓC',
    subtitle: 'Game show 10 câu hỏi gay cấn cùng Bé Mầm Xanh và bảng xếp hạng.',
    color: '#FFD34E',
    image: zoneArenaStageImg,
    activitiesCount: 1,
  },
  {
    id: 5 as const,
    screen: 'zone5' as const,
    title: 'XƯỞNG SÁNG TẠO – LẬP KẾ HOẠCH CHĂM SÓC',
    subtitle: 'Thiết kế bản kế hoạch chăm sóc tại nhà và viết nhật ký khoa học.',
    color: '#A78BFA',
    image: zoneCreativeWorkshopImg,
    activitiesCount: 1,
  },
];

export const PLANTS_DATA: PlantInfo[] = [
  {
    id: 'cactus',
    name: 'Cây xương rồng',
    tagline: 'Chiến binh chịu nắng gió sa mạc',
    sunlight: 'Nhiều nắng trực tiếp',
    water: 'Cần rất ít nước',
    soil: 'Đất cát, khô ráo, thoát nước tốt',
    conditions: [
      'Thích hợp nơi nhiều nắng.',
      'Cần ít nước, không tưới hằng ngày.',
      'Phù hợp với đất khô ráo, thoát nước nhanh.',
    ],
    anatomy: {
      roots:
        'Rễ ăn nông và lan rộng để nhanh chóng hút ẩm khi có mưa, không chịu được ngập úng lâu.',
      leaves:
        'Lá biến đổi thành gai nhọn giúp giảm thoát hơi nước và bảo vệ cây.',
      flowers:
        'Hoa mọc trên đỉnh thân mọng nước khi cây nhận đủ ánh nắng ấm áp.',
    },
    safetyTip:
      'Gai xương rồng sắc nhọn, em hãy đeo găng tay hoặc nhờ người lớn hỗ trợ khi chuyển chậu nhé!',
  },
  {
    id: 'waterlily',
    name: 'Cây hoa súng',
    tagline: 'Nàng thơ duyên dáng trên mặt hồ',
    sunlight: 'Nhiều ánh sáng mặt trời',
    water: 'Sống trực tiếp trong nước',
    soil: 'Bùn ẩm dưới đáy ao, hồ hoặc chậu nước',
    conditions: [
      'Sống trong nước.',
      'Thích hợp nơi có nhiều ánh sáng.',
      'Cần mặt nước thoáng và sạch để lá nổi.',
    ],
    anatomy: {
      roots: 'Rễ bám chặt vào lớp bùn dưới đáy nước để giữ cây và hút khoáng chất.',
      leaves: 'Lá bản tròn rộng, nổi trên mặt nước để đón ánh nắng mặt trời.',
      flowers: 'Hoa nở rộ vươn trên mặt nước vào ban ngày khi có đủ nắng.',
    },
    safetyTip:
      'Khi quan sát cây ở ao, hồ, em nhớ đứng ở vị trí an toàn và đi cùng người lớn!',
  },
  {
    id: 'bougainvillea',
    name: 'Cây hoa giấy',
    tagline: 'Rực rỡ sắc màu dưới nắng vàng',
    sunlight: 'Ưa nơi nhiều nắng',
    water: 'Vừa phải, tránh ngập úng',
    soil: 'Đất tơi xốp, không quá ẩm',
    conditions: [
      'Thích nơi nhiều nắng.',
      'Thích hợp với đất không quá ẩm.',
      'Cần cắt tỉa nhẹ nhàng sau khi hoa tàn (có người lớn hướng dẫn).',
    ],
    anatomy: {
      roots:
        'Rễ phát triển khỏe, ưa đất tơi xốp thoáng khí; nếu đất sũng nước rễ dễ bị thối.',
      leaves:
        'Lá xanh nhỏ xen kẽ thân leo giúp cây quang hợp mạnh dưới ánh nắng.',
      flowers:
        'Những cánh mỏng rực rỡ thực chất là lá bắc bao quanh bông hoa nhỏ bên trong.',
    },
    safetyTip:
      'Cành hoa giấy có gai nhỏ; khi cần tỉa cành bằng kéo sắc, em hãy nhờ người lớn thực hiện giúp nhé!',
  },
  {
    id: 'orchid',
    name: 'Cây hoa lan',
    tagline: 'Vẻ đẹp thanh tao dưới tán râm mát',
    sunlight: 'Bóng râm hoặc có lưới che giảm nắng',
    water: 'Giữ ẩm nhẹ, thoáng khí, không đọng nước',
    soil: 'Thường bám trên thân cây gỗ hoặc giá thể vỏ thông, than củi',
    conditions: [
      'Thường bám trên thân cây gỗ.',
      'Phù hợp nơi bóng râm hoặc có lưới che giảm nắng.',
      'Cần độ ẩm thoáng nhẹ, tránh ánh nắng gắt giữa trưa.',
    ],
    anatomy: {
      roots:
        'Rễ khí sinh mập màu trắng xanh, có khả năng bám vào thân gỗ và hút ẩm từ không khí.',
      leaves:
        'Lá dày giữ nước tốt, dễ bị cháy vàng nếu đặt trực tiếp dưới nắng gắt.',
      flowers: 'Chùm hoa lâu tàn, nở đẹp ở nơi có ánh sáng dịu nhẹ và thoáng gió.',
    },
    safetyTip:
      'Khi treo giỏ lan hoặc dùng bình phun sương, em nên đặt chậu ở độ cao vừa tầm an toàn.',
  },
];

export const PLANT_CLINIC_CASES: ClinicCase[] = [
  {
    id: 'clinic_cactus',
    subjectId: 'cactus',
    title: 'Ca bệnh 1: Cây xương rồng bị úng nước',
    situation:
      'Bạn Nam ngày nào cũng tưới thật nhiều nước cho chậu xương rồng. Gần đây thân cây mềm nhũn và úa vàng.',
    observationPrompt: 'Em hãy quan sát đất trong chậu và trạng thái cây xương rồng!',
    hint: 'Xương rồng sống ở nơi khô hạn, tích nước sẵn trong thân mọng nên không cần tưới nhiều.',
    options: [
      {
        id: 'a',
        text: 'Ngừng tưới nước ngay, đặt cây ở nơi có nhiều nắng và thay sang đất khô ráo, thoát nước tốt.',
        isCorrect: true,
        feedback:
          'Tuyệt vời! Em đã hiểu nhu cầu của cây xương rồng. Xương rồng cần ít nước, nhiều nắng và đất khô thoáng.',
      },
      {
        id: 'b',
        text: 'Tiếp tục tưới thêm nhiều nước để rửa trôi đất cũ.',
        isCorrect: false,
        feedback:
          'Chưa chính xác, em thử quan sát lại nhé! Tưới thêm nước sẽ làm rễ xương rồng bị thối nặng hơn.',
      },
      {
        id: 'c',
        text: 'Đem chậu xương rồng cất vào trong tủ tối.',
        isCorrect: false,
        feedback:
          'Hãy suy nghĩ thêm một chút! Xương rồng rất thích nơi có nhiều ánh nắng mặt trời.',
      },
    ],
    takeaway: 'Cây xương rồng cần ít nước, đất khô ráo và nhiều ánh nắng.',
  },
  {
    id: 'clinic_orchid',
    subjectId: 'orchid',
    title: 'Ca bệnh 2: Cây hoa lan bị cháy nắng',
    situation:
      'Chậu hoa lan được đặt ngoài sân không có mái che dưới ánh nắng gay gắt buổi trưa. Lá lan xuất hiện vết cháy vàng.',
    observationPrompt: 'Theo em, cây hoa lan đang gặp điều kiện ánh sáng như thế nào?',
    hint: 'Trong tự nhiên, hoa lan thường bám trên thân cây gỗ lớn dưới tán rừng râm mát.',
    options: [
      {
        id: 'a',
        text: 'Đưa chậu lan vào nơi bóng râm hoặc dưới lưới che giảm nắng và thoáng gió.',
        isCorrect: true,
        feedback:
          'Chính xác! Em thật tinh mắt! Hoa lan thích ánh sáng dịu dưới bóng râm hoặc lưới che giảm nắng.',
      },
      {
        id: 'b',
        text: 'Để nguyên giữa sân nắng gắt để cây mau ra hoa.',
        isCorrect: false,
        feedback:
          'Chưa chính xác! Nắng gắt trực tiếp sẽ làm cháy lá và héo rễ hoa lan.',
      },
      {
        id: 'c',
        text: 'Phun thật nhiều phân bón hóa học lên lá.',
        isCorrect: false,
        feedback:
          'Không nên làm vậy đâu! Học sinh không tự ý dùng phân hóa học và cây đang cần giảm nắng gắt trước tiên.',
      },
    ],
    takeaway: 'Cây hoa lan phù hợp nơi bóng râm hoặc có lưới che giảm nắng.',
  },
  {
    id: 'clinic_bougainvillea',
    subjectId: 'bougainvillea',
    title: 'Ca bệnh 3: Cây hoa giấy héo rũ vì thiếu nước',
    situation:
      'Sau nhiều ngày trời nắng không được tưới nước, đất trong chậu hoa giấy khô trắng và lá rũ xuống.',
    observationPrompt: 'Cây hoa giấy đang thiếu yếu tố sống nào quan trọng nhất?',
    hint: 'Cây hoa giấy không ưa đất quá ẩm, nhưng nếu thiếu nước kéo dài lá sẽ bị héo.',
    options: [
      {
        id: 'a',
        text: 'Tưới lượng nước vừa đủ làm ẩm đất (không để úng) và tiếp tục đặt cây nơi nhiều nắng.',
        isCorrect: true,
        feedback:
          'Tuyệt vời! Cây hoa giấy đã tươi tỉnh trở lại nhờ được cung cấp đủ nước kịp thời.',
      },
      {
        id: 'b',
        text: 'Không tưới nước nữa vì hoa giấy không cần nước.',
        isCorrect: false,
        feedback:
          'Hãy suy nghĩ thêm! Mọi loại cây đều cần nước, chỉ là lượng nước nhiều hay ít khác nhau thôi.',
      },
      {
        id: 'c',
        text: 'Ngâm ngập cả chậu hoa giấy trong bể nước suốt nhiều tuần.',
        isCorrect: false,
        feedback:
          'Chưa phù hợp! Hoa giấy thích đất không quá ẩm, ngâm ngập nước lâu sẽ làm hỏng rễ.',
      },
    ],
    takeaway: 'Cây hoa giấy cần tưới nước vừa đủ khi đất khô và ưa nơi nhiều nắng.',
  },
  {
    id: 'clinic_soil',
    subjectId: 'sprout',
    title: 'Ca bệnh 4: Đất trong chậu bị nén quá chặt',
    situation:
      'Cây xanh trồng trong chậu lâu ngày có bề mặt đất cứng, đóng váng khiến nước tưới khó thấm xuống rễ và cây chậm lớn.',
    observationPrompt: 'Làm sao để rễ cây dễ hô hấp và hút nước, chất khoáng tốt hơn?',
    hint: 'Rễ cây cần khoảng trống thoáng khí trong đất để phát triển khỏe mạnh.',
    options: [
      {
        id: 'a',
        text: 'Nhờ người lớn hướng dẫn dùng dụng cụ xới nhẹ làm đất tơi xốp quanh gốc, kết hợp bón phân phù hợp.',
        isCorrect: true,
        feedback:
          'Chính xác! Xới đất giúp đất tơi xốp, thoáng khí, tạo điều kiện thuận lợi cho rễ phát triển.',
      },
      {
        id: 'b',
        text: 'Lấy tay nén chặt đất thêm nữa để giữ gốc cây.',
        isCorrect: false,
        feedback:
          'Chưa đúng rồi! Nén chặt đất làm rễ cây bị ngạt, khó hút nước và không khí.',
      },
      {
        id: 'c',
        text: 'Rải sỏi kín mặt chậu mà không làm tơi đất.',
        isCorrect: false,
        feedback:
          'Thử nghĩ cách giúp đất thông thoáng hơn xem nào! Em có thể bấm Gợi ý nhé.',
      },
    ],
    takeaway:
      'Xới đất làm đất tơi xốp giúp không khí và nước thấm xuống rễ, giúp cây phát triển tốt.',
  },
];

export const PLANT_MATCH_PAIRS: MatchPair[] = [
  {
    id: 'p1',
    left: 'Tưới nước',
    right: 'Nước',
    explanation: 'Tưới nước đúng lượng giúp cung cấp nước để cây vận chuyển chất dinh dưỡng và tươi tốt.',
  },
  {
    id: 'p2',
    left: 'Bón phân phù hợp',
    right: 'Chất dinh dưỡng, chất khoáng',
    explanation: 'Bón phân hợp lý (cùng người lớn hướng dẫn) bổ sung chất dinh dưỡng, chất khoáng cho cây.',
  },
  {
    id: 'p3',
    left: 'Đưa cây ra nơi có ánh sáng thích hợp',
    right: 'Ánh sáng',
    explanation: 'Mỗi loài cây cần mức độ ánh sáng khác nhau để lá thực hiện quang hợp tạo chất sống.',
  },
  {
    id: 'p4',
    left: 'Xới đất',
    right: 'Làm đất tơi xốp, tạo điều kiện thuận lợi cho rễ phát triển',
    explanation: 'Đất tơi xốp giúp không khí, nước và chất khoáng dễ dàng tiếp cận với bộ rễ.',
  },
];

export const ANIMALS_DATA: AnimalInfo[] = [
  {
    id: 'poultry',
    name: 'Gà và vịt',
    subtitle: 'Gia cầm thân quen ở sân vườn, ao hồ',
    food: 'Thóc, ngô, cám, rau xanh thái nhỏ, giun nhỏ; không cho ăn thức ăn ôi thiu hoặc bánh kẹo.',
    water: 'Nước uống sạch thay hằng ngày; vịt thích có thêm máng nước hoặc ao sạch để rỉa lông.',
    air: 'Chuồng trại thoáng khí, sạch sẽ, không ẩm mốc.',
    temperature: 'Gà con, vịt con mới nở rất cần giữ ấm (che chắn gió lùa hoặc đèn sưởi an toàn).',
    lightAndHabitat: 'Sân vườn có ánh sáng tự nhiên và chỗ có mái che tránh mưa nắng.',
    keyTakeaway:
      'Gà, vịt cần thức ăn từ hạt và rau, nước sạch và đặc biệt phải giữ ấm cho gà con, vịt con khi trời lạnh.',
    safetyTip:
      'Khi thấy gà, vịt có dấu hiệu bỏ ăn, xù lông bất thường, em cần báo ngay cho người lớn biết!',
  },
  {
    id: 'pig',
    name: 'Lợn',
    subtitle: 'Vật nuôi cần chuồng trại sạch sẽ',
    food: 'Cám, rau củ nấu chín hoặc thức ăn chuyên dụng phù hợp từng lứa tuổi.',
    water: 'Cung cấp đầy đủ nước uống sạch ở máng riêng.',
    air: 'Chuồng thoáng mát, thường xuyên dọn phân và chất thải để hạn chế mùi và mầm bệnh.',
    temperature: 'Mát mẻ vào mùa hè (tắm/thoáng gió hợp lý), kín gió ấm áp vào mùa đông.',
    lightAndHabitat: 'Chuồng nuôi khô ráo, đủ ánh sáng tự nhiên, có độ dốc thoát nước tốt.',
    keyTakeaway:
      'Vệ sinh chuồng trại thường xuyên giúp giữ môi trường sống sạch sẽ, phòng tránh dịch bệnh cho lợn.',
    safetyTip:
      'Việc xử lý chất thải và dọn chuồng lớn cần có sự hướng dẫn và thực hiện cùng người lớn.',
  },
  {
    id: 'buffalo',
    name: 'Trâu, bò',
    subtitle: 'Người bạn to khỏe của nhà nông',
    food: 'Cỏ tươi, rơm khô sạch, thân ngô và bổ sung khoáng/cám khi cần.',
    water: 'Uống nhiều nước sạch mỗi ngày vì cơ thể to lớn.',
    air: 'Chuồng rộng rãi, thông thoáng, xa nguồn khói bụi độc hại.',
    temperature: 'Trời nắng nóng cần bóng mát, cho trâu đầm bùn/tắm mát; trời rét cần che bạt kín gió và lót rơm khô.',
    lightAndHabitat: 'Đồng cỏ rộng nhiều ánh sáng kết hợp chuồng nghỉ có mái che chắc chắn.',
    keyTakeaway:
      'Trâu, bò ăn cỏ và cần được che chắn chuồng trại cẩn thận trước thời tiết quá nóng hoặc quá rét.',
    safetyTip:
      'Trâu, bò có kích thước lớn; em chỉ quan sát từ khoảng cách an toàn và luôn có người lớn đi cùng.',
  },
  {
    id: 'pet',
    name: 'Chó và mèo',
    subtitle: 'Thú cưng gần gũi trong gia đình',
    food: 'Thức ăn giàu đạm phù hợp (cơm, thịt cá nấu chín, hạt dinh dưỡng); tránh sô-cô-la, xương nhỏ nhọn.',
    water: 'Luôn có bát nước sạch tươi mát bên cạnh chỗ ăn.',
    air: 'Nơi ngủ sạch sẽ, khô thoáng, không bí bách.',
    temperature: 'Ổ nằm ấm áp khi trời lạnh và chỗ nằm mát mẻ, tránh nắng gắt khi trời hè.',
    lightAndHabitat: 'Không gian vận động an toàn, tắm rửa và chải lông định kỳ.',
    keyTakeaway:
      'Chó, mèo cần thức ăn riêng an toàn, nước sạch, nơi ở gọn gàng và được đưa đi tiêm phòng cùng người lớn.',
    safetyTip:
      'Không trêu chọc chó mèo khi đang ăn hoặc đang bị đau; nếu thú cưng bị ốm, hãy nhờ người lớn đưa đi bác sĩ thú y.',
  },
];

export const ANIMAL_CLINIC_MISSIONS: ClinicCase[] = [
  {
    id: 'duck_hungry',
    subjectId: 'duck',
    title: 'Nhiệm vụ 1 – Bạn vịt đang đói',
    situation: 'Đàn vịt đang kêu quạc quạc và chạy quanh sân tìm thức ăn.',
    observationPrompt: 'Em cần làm gì để đáp ứng đúng nhu cầu dinh dưỡng cho đàn vịt?',
    hint: 'Vật nuôi cần thức ăn phù hợp với đặc điểm loài của chúng, không ăn đồ ngọt của người.',
    options: [
      {
        id: 'a',
        text: 'Cho vịt ăn thức ăn phù hợp (thóc, cám, rau xanh thái nhỏ) cùng nước uống sạch.',
        isCorrect: true,
        feedback:
          'Rất tốt! Em biết chăm sóc vật nuôi đúng cách rồi! Thức ăn phù hợp giúp vịt khỏe mạnh và lớn nhanh.',
      },
      {
        id: 'b',
        text: 'Để vịt tự tìm thức ăn trong mọi điều kiện mà không cần cho ăn.',
        isCorrect: false,
        feedback:
          'Chưa đúng rồi! Khi nuôi trong chuồng hay sân vườn, vịt không thể tự tìm đủ thức ăn dinh dưỡng.',
      },
      {
        id: 'c',
        text: 'Cho vịt ăn bánh kẹo ngọt của con người.',
        isCorrect: false,
        feedback:
          'Không nên đâu! Bánh kẹo chứa nhiều đường và phụ gia, không phù hợp với hệ tiêu hóa của vịt.',
      },
    ],
    takeaway: 'Cần cho vật nuôi ăn thức ăn phù hợp với đặc điểm của từng loài.',
  },
  {
    id: 'pig_hygiene',
    subjectId: 'pig',
    title: 'Nhiệm vụ 2 – Chuồng nuôi chưa sạch',
    situation: 'Chuồng lợn có nhiều chất thải và thức ăn thừa vương vãi gây mùi khó chịu.',
    observationPrompt: 'Em nên đề xuất việc làm nào để bảo vệ sức khỏe vật nuôi?',
    hint: 'Môi trường bẩn dễ sinh ra vi khuẩn và mầm bệnh gây hại cho cả vật nuôi lẫn con người.',
    options: [
      {
        id: 'a',
        text: 'Vệ sinh chuồng nuôi thường xuyên (cùng người lớn dọn chất thải, rửa sạch máng ăn uống).',
        isCorrect: true,
        feedback:
          'Chính xác! Vệ sinh chuồng trại thường xuyên giúp giữ môi trường sống sạch sẽ, hạn chế mầm bệnh.',
      },
      {
        id: 'b',
        text: 'Để chuồng bẩn lâu ngày rồi dọn một lần.',
        isCorrect: false,
        feedback:
          'Chưa chính xác! Chuồng bẩn lâu ngày sẽ làm vật nuôi dễ mắc bệnh truyền nhiễm.',
      },
      {
        id: 'c',
        text: 'Không dọn chuồng mà chỉ đổ thêm nhiều thức ăn.',
        isCorrect: false,
        feedback:
          'Hãy suy nghĩ lại nhé! Thức ăn rơi vào nền bẩn sẽ bị nhiễm khuẩn, gây đau bụng cho vật nuôi.',
      },
    ],
    takeaway:
      'Vệ sinh chuồng trại thường xuyên giữ môi trường sạch sẽ (học sinh thực hiện dưới sự hướng dẫn của người lớn).',
  },
  {
    id: 'chick_cold',
    subjectId: 'chick',
    title: 'Nhiệm vụ 3 – Trời lạnh',
    situation: 'Gió mùa đông bắc tràn về, đàn vịt con và gà con đang đứng co ro, run rẩy.',
    observationPrompt: 'Em cần làm gì để giúp các bạn nhỏ vượt qua thời tiết lạnh giá?',
    hint: 'Vật nuôi non rất dễ bị cảm lạnh nếu chuồng bị gió lùa hoặc nền bị ẩm ướt.',
    options: [
      {
        id: 'a',
        text: 'Che chắn chuồng kín gió, giữ nơi ở khô ráo và giữ ấm phù hợp cho vật nuôi.',
        isCorrect: true,
        feedback:
          'Tuyệt vời! Các bạn gà con, vịt con đã ấm áp trở lại và không còn run rẩy nữa.',
      },
      {
        id: 'b',
        text: 'Để vật nuôi ở ngoài trời cho quen với gió lạnh.',
        isCorrect: false,
        feedback:
          'Không nên! Vật nuôi non rất yếu trước gió rét, để ngoài trời sẽ dễ bị ốm.',
      },
      {
        id: 'c',
        text: 'Đổ nước lạnh lên người vật nuôi.',
        isCorrect: false,
        feedback:
          'Nguy hiểm lắm! Đổ nước lạnh khi trời rét làm vật nuôi mất nhiệt và có thể bị bệnh nặng.',
      },
    ],
    takeaway: 'Khi trời lạnh, cần che chắn chuồng, giữ nơi ở khô ráo và giữ ấm cho vật nuôi.',
  },
  {
    id: 'cow_hot',
    subjectId: 'buffalo',
    title: 'Nhiệm vụ 4 – Trời nắng nóng',
    situation: 'Buổi trưa mùa hè nắng gắt, vật nuôi đang ở bãi đất trống không có bóng cây hay mái che.',
    observationPrompt: 'Em nên chăm sóc vật nuôi như thế nào trong thời tiết nắng nóng?',
    hint: 'Giống như con người, khi trời nóng vật nuôi cần tránh nắng gắt và uống nhiều nước mát sạch.',
    options: [
      {
        id: 'a',
        text: 'Cung cấp bóng mát, nước uống sạch và giữ nơi ở thông thoáng.',
        isCorrect: true,
        feedback:
          'Chính xác! Bóng mát, không khí thông thoáng và nước sạch giúp vật nuôi hạ nhiệt an toàn.',
      },
      {
        id: 'b',
        text: 'Tiếp tục để vật nuôi đứng dưới trời nắng gắt.',
        isCorrect: false,
        feedback:
          'Chưa đúng! Nắng gắt kéo dài có thể khiến vật nuôi bị say nắng, mệt lả.',
      },
      {
        id: 'c',
        text: 'Không cho vật nuôi uống nước để tiết kiệm.',
        isCorrect: false,
        feedback:
          'Sai rồi! Trời nắng làm vật nuôi mất nước nhanh, cần bổ sung nước sạch đầy đủ.',
      },
    ],
    takeaway:
      'Khi trời nắng nóng, cần đảm bảo bóng mát, nước uống sạch và nơi ở thông thoáng.',
  },
];

export const ANIMAL_MATCH_PAIRS: MatchPair[] = [
  {
    id: 'a1',
    left: 'Thức ăn',
    right: 'Cung cấp dinh dưỡng',
    explanation: 'Thức ăn phù hợp cung cấp năng lượng và chất dinh dưỡng cho vật nuôi lớn lên.',
  },
  {
    id: 'a2',
    left: 'Nước uống',
    right: 'Đáp ứng nhu cầu về nước',
    explanation: 'Nước sạch giúp tiêu hóa thức ăn và điều hòa thân nhiệt cho vật nuôi.',
  },
  {
    id: 'a3',
    left: 'Vệ sinh chuồng trại',
    right: 'Giữ môi trường sống sạch sẽ',
    explanation: 'Dọn dẹp chuồng nuôi thường xuyên giúp hạn chế vi khuẩn và mầm bệnh.',
  },
  {
    id: 'a4',
    left: 'Che chắn chuồng',
    right: 'Bảo vệ vật nuôi trước thời tiết bất lợi',
    explanation: 'Mái che và vách chắn giúp vật nuôi tránh mưa bão, gió lùa hoặc nắng gắt.',
  },
  {
    id: 'a5',
    left: 'Giữ ấm',
    right: 'Giúp vật nuôi thích nghi khi trời lạnh',
    explanation: 'Lót ổ rơm khô và sưởi ấm an toàn giúp vật nuôi non khỏe mạnh vào mùa đông.',
  },
];

export const ARENA_QUESTIONS: ArenaQuestion[] = [
  {
    id: 'q1',
    question: 'Việc làm nào giúp cung cấp nước cho cây?',
    options: ['Tưới nước', 'Xới đất', 'Che lưới nắng', 'Nhổ cỏ'],
    correctIndex: 0,
    hint: 'Công việc này sử dụng bình tưới hoặc vòi nước nhẹ nhàng.',
    explanation: 'Tưới nước đúng lượng giúp cung cấp nước cho rễ cây hút lên nuôi thân và lá.',
  },
  {
    id: 'q2',
    question: 'Vì sao cần bón phân phù hợp cho cây?',
    options: [
      'Để cây đổi màu lá thành tím',
      'Bổ sung chất dinh dưỡng, chất khoáng cho cây',
      'Để đất khô cứng hơn',
      'Để thay thế hoàn toàn ánh sáng',
    ],
    correctIndex: 1,
    hint: 'Phân bón chứa các khoáng chất thiết yếu giúp cây phát triển khỏe mạnh.',
    explanation: 'Bón phân phù hợp giúp bổ sung chất dinh dưỡng và chất khoáng cần thiết cho cây.',
  },
  {
    id: 'q3',
    question: 'Cây xương rồng thích hợp với điều kiện nào?',
    options: [
      'Ngập sâu trong nước',
      'Nơi bóng râm ẩm ướt',
      'Nơi nhiều nắng, đất khô ráo và ít nước',
      'Trong phòng tối hoàn toàn',
    ],
    correctIndex: 2,
    hint: 'Cây xương rồng có thân mọng nước và lá biến thành gai để chịu khô hạn.',
    explanation: 'Cây xương rồng thích hợp nơi nhiều nắng, đất khô ráo và cần ít nước.',
  },
  {
    id: 'q4',
    question: 'Cây hoa lan thường thích hợp ở đâu?',
    options: [
      'Nơi bóng râm hoặc có lưới che giảm nắng',
      'Giữa bãi cát nắng gắt không che chắn',
      'Chìm hoàn toàn dưới đáy ao',
      'Trong hộp kín không có không khí',
    ],
    correctIndex: 0,
    hint: 'Hoa lan thường bám trên thân cây gỗ dưới tán cây râm mát.',
    explanation: 'Cây hoa lan phù hợp nơi bóng râm hoặc có lưới che giảm nắng để tránh cháy lá.',
  },
  {
    id: 'q5',
    question: 'Việc xới đất quanh gốc cây có tác dụng gì?',
    options: [
      'Làm đất cứng chặt lại',
      'Làm đất tơi xốp, tạo điều kiện thuận lợi cho rễ phát triển',
      'Làm cây không cần ánh sáng nữa',
      'Ngăn không cho nước thấm vào đất',
    ],
    correctIndex: 1,
    hint: 'Rễ cây cần không khí và nước dễ dàng đi qua các khe đất.',
    explanation: 'Xới đất giúp đất tơi xốp, thoáng khí, tạo điều kiện thuận lợi cho rễ phát triển.',
  },
  {
    id: 'q6',
    question: 'Vật nuôi cần những gì để sống và phát triển?',
    options: [
      'Chỉ cần thức ăn ngọt',
      'Chỉ cần nhốt trong chuồng tối',
      'Thức ăn, nước, không khí, nhiệt độ và ánh sáng thích hợp',
      'Không cần uống nước',
    ],
    correctIndex: 2,
    hint: 'Các nhu cầu sống cơ bản của động vật bao gồm cả ăn uống và môi trường xung quanh.',
    explanation: 'Vật nuôi cần đủ thức ăn, nước uống, không khí, nhiệt độ và ánh sáng thích hợp.',
  },
  {
    id: 'q7',
    question: 'Vì sao cần vệ sinh chuồng trại thường xuyên?',
    options: [
      'Để giữ môi trường sống sạch sẽ, hạn chế mầm bệnh',
      'Để chuồng trại trở nên ẩm ướt hơn',
      'Để vật nuôi không cần ăn nữa',
      'Chỉ để cho đẹp mắt mà không liên quan sức khỏe',
    ],
    correctIndex: 0,
    hint: 'Chất thải tích tụ lâu ngày dễ sinh ra vi khuẩn gây hại.',
    explanation: 'Vệ sinh chuồng trại giúp giữ môi trường sống sạch sẽ và hạn chế mầm bệnh.',
  },
  {
    id: 'q8',
    question: 'Khi thời tiết lạnh, cần làm gì để chăm sóc vật nuôi?',
    options: [
      'Đưa vật nuôi ra ngoài gió lớn',
      'Tưới nước lạnh cho vật nuôi',
      'Che chắn chuồng và giữ ấm phù hợp',
      'Tháo bỏ mái che của chuồng',
    ],
    correctIndex: 2,
    hint: 'Cần ngăn gió lùa và giữ nhiệt độ ấm áp cho vật nuôi.',
    explanation: 'Che chắn chuồng kín gió, giữ nền khô ráo và giữ ấm giúp vật nuôi khỏe mạnh khi trời rét.',
  },
  {
    id: 'q9',
    question: 'Khi trời nóng, nên chăm sóc vật nuôi như thế nào?',
    options: [
      'Để vật nuôi dưới nắng gắt buổi trưa',
      'Không cho vật nuôi uống nước',
      'Đóng kín mọi cửa thông gió',
      'Có bóng mát, nước uống sạch và nơi ở thông thoáng',
    ],
    correctIndex: 3,
    hint: 'Vật nuôi cần được giải nhiệt, tránh ánh nắng trực tiếp và bổ sung nước.',
    explanation: 'Bóng mát, nước sạch và chuồng thông thoáng giúp vật nuôi tránh bị say nắng.',
  },
  {
    id: 'q10',
    question: 'Vì sao không nên chăm sóc tất cả các loại cây giống hệt nhau?',
    options: [
      'Vì mỗi loại cây có nhu cầu nước, ánh sáng và điều kiện sống khác nhau',
      'Vì cây nào cũng thích ngập trong nước',
      'Vì cây trồng không cần ánh sáng',
      'Vì chỉ có cây hoa mới cần đất',
    ],
    correctIndex: 0,
    hint: 'Hãy nhớ sự khác nhau giữa cây xương rồng, cây hoa súng và cây hoa lan!',
    explanation: 'Mỗi loại cây có nhu cầu về nước, ánh sáng, đất và môi trường sống riêng.',
  },
  {
    id: 'q11',
    question: 'Khi phát hiện vật nuôi có dấu hiệu bị ốm hoặc bỏ ăn bất thường, học sinh nên làm gì?',
    options: [
      'Tự ý lấy thuốc của người cho vật nuôi uống',
      'Báo ngay cho người lớn để nhờ kiểm tra và chăm sóc đúng cách',
      'Giấu kín không nói cho ai biết',
      'Cho vật nuôi ăn thật nhiều bánh kẹo',
    ],
    correctIndex: 1,
    hint: 'Học sinh không tự ý dùng thuốc thú y hay điều trị cho vật nuôi bị bệnh.',
    explanation: 'Cần báo ngay cho người lớn hoặc bác sĩ thú y để chăm sóc an toàn và đúng cách.',
  },
  {
    id: 'q12',
    question: 'Cây hoa súng sống ở môi trường nào?',
    options: [
      'Trên cành cây gỗ cao',
      'Trong sa mạc khô cằn',
      'Sống trong nước, nơi có nhiều ánh sáng',
      'Trong hang tối không có mặt trời',
    ],
    correctIndex: 2,
    hint: 'Lá hoa súng tròn và nổi bồng bềnh trên mặt nước.',
    explanation: 'Cây hoa súng sống trong nước và ưa nơi có nhiều ánh sáng.',
  },
];
