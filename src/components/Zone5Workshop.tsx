import React, { useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Download,
  Plus,
  Printer,
  Save,
  Trash2,
} from 'lucide-react';
import { zoneCreativeWorkshopImg } from '../assets/images';
import { CarePlan, CareTaskItem, GuideMood, JournalEntry, TimeSlot } from '../types';
import { soundEngine } from '../utils/sound';

interface Zone5Props {
  studentName: string;
  carePlans: CarePlan[];
  journalEntries: JournalEntry[];
  onSavePlan: (plan: CarePlan) => void;
  onAddJournal: (entry: JournalEntry) => void;
  onGuideChange: (msg: string, mood: GuideMood) => void;
  onTriggerBurst: (label: string) => void;
  onBackHome: () => void;
  onGoSummary: () => void;
}

const PLANT_CATEGORIES = [
  'Cây hoa',
  'Cây rau',
  'Cây ăn quả',
  'Cây xương rồng',
  'Cây hoa lan',
  'Loại cây khác',
];

const ANIMAL_CATEGORIES = ['Gà', 'Vịt', 'Chó', 'Mèo', 'Trâu, bò', 'Vật nuôi khác'];

const PLANT_TASK_SUGGESTIONS = [
  'Tưới nước',
  'Bón phân phù hợp',
  'Xới đất',
  'Đặt cây ở nơi có ánh sáng phù hợp',
  'Kiểm tra tình trạng cây',
];

const ANIMAL_TASK_SUGGESTIONS = [
  'Cho ăn thức ăn phù hợp',
  'Thay nước uống sạch',
  'Vệ sinh chuồng nuôi / khay ở',
  'Kiểm tra nhiệt độ, che nắng hoặc giữ ấm',
  'Quan sát biểu hiện sức khỏe vật nuôi',
];

function getStarterPreset(type: 'plant' | 'animal', category: string) {
  if (type === 'plant') {
    if (category === 'Cây xương rồng') {
      return {
        livingConditions: 'Nơi nhiều nắng, đất cát khô ráo, thoát nước tốt, cần ít nước.',
        safetyNotes: 'Đeo găng tay tránh gai nhọn; nhờ người lớn hỗ trợ khi thay đất.',
        trackingMethod: 'Kiểm tra độ khô của đất trước khi tưới, quan sát thân căng mọng.',
      };
    }
    if (category === 'Cây hoa lan') {
      return {
        livingConditions: 'Nơi bóng râm hoặc có lưới che giảm nắng, thoáng gió, bám giá thể vỏ thông.',
        safetyNotes: 'Treo chậu vừa tầm tay; không tự ý pha phân bón hóa học.',
        trackingMethod: 'Quan sát màu lá xanh mượt và rễ khí sinh phát triển.',
      };
    }
    return {
      livingConditions: 'Nơi có ánh sáng phù hợp, đất tơi xốp đủ ẩm (không ngập úng).',
      safetyNotes: 'Nhờ người lớn hướng dẫn khi dùng kéo tỉa cành hoặc bón phân.',
      trackingMethod: 'Đo chiều cao cây mỗi tuần và đếm số lá non mới mọc.',
    };
  }

  if (category === 'Gà' || category === 'Vịt') {
    return {
      foodOrNutrients: 'Thóc, ngô, cám, rau xanh thái nhỏ.',
      waterNeeds: 'Nước uống sạch thay mỗi ngày trong máng sạch.',
      livingConditions: 'Chuồng khô ráo, thoáng khí, có sân vườn đủ ánh sáng.',
      weatherProtection: 'Che chắn kín gió và giữ ấm khi trời lạnh; tạo bóng mát khi trời nắng.',
      hygieneMethod: 'Quét dọn chất thải, rửa máng ăn uống thường xuyên cùng người lớn.',
      safetyNotes: 'Rửa tay sạch bằng xà phòng sau khi chăm sóc; báo người lớn nếu gà vịt bỏ ăn.',
    };
  }

  return {
    foodOrNutrients: 'Thức ăn phù hợp với đặc điểm loài (cỏ sạch / cơm thịt nấu chín / cám).',
    waterNeeds: 'Luôn có đủ nước uống sạch hằng ngày.',
    livingConditions: 'Nơi ở sạch sẽ, thông thoáng, đủ ánh sáng tự nhiên.',
    weatherProtection: 'Có mái che nắng nóng và chỗ nằm ấm áp kín gió khi trời rét.',
    hygieneMethod: 'Vệ sinh chuồng trại, chỗ ở thường xuyên dưới sự hướng dẫn của người lớn.',
    safetyNotes: 'Không tự ý dùng thuốc thú y; báo ngay người lớn khi vật nuôi có dấu hiệu lạ.',
  };
}

export const Zone5Workshop: React.FC<Zone5Props> = ({
  studentName,
  carePlans,
  journalEntries,
  onSavePlan,
  onAddJournal,
  onGuideChange,
  onTriggerBurst,
  onBackHome,
  onGoSummary,
}) => {
  const [planType, setPlanType] = useState<'plant' | 'animal'>('plant');
  const [category, setCategory] = useState<string>('Cây hoa');
  const [subjectName, setSubjectName] = useState<string>('Chậu hoa hồng ban công');
  const initialPreset = getStarterPreset('plant', 'Cây hoa');
  const [livingConditions, setLivingConditions] = useState<string>(
    initialPreset.livingConditions || ''
  );
  const [foodOrNutrients, setFoodOrNutrients] = useState<string>('');
  const [waterNeeds, setWaterNeeds] = useState<string>('');
  const [weatherProtection, setWeatherProtection] = useState<string>('');
  const [hygieneMethod, setHygieneMethod] = useState<string>('');
  const [safetyNotes, setSafetyNotes] = useState<string>(
    initialPreset.safetyNotes || ''
  );
  const [trackingMethod, setTrackingMethod] = useState<string>(
    initialPreset.trackingMethod || ''
  );
  const [careGoal, setCareGoal] = useState<string>(
    'Giúp cây phát triển khỏe mạnh, ra lá xanh và hoa đẹp.'
  );

  const [tasks, setTasks] = useState<CareTaskItem[]>([
    { id: 't1', label: 'Tưới nước', timeSlots: ['Sáng'] },
    { id: 't2', label: 'Kiểm tra tình trạng cây', timeSlots: ['Chiều'] },
  ]);
  const [customTaskInput, setCustomTaskInput] = useState('');
  const [savedNotice, setSavedNotice] = useState(false);

  // Journal form state
  const [jSubject, setJSubject] = useState('Chậu hoa hồng ban công');
  const [jDone, setJDone] = useState('');
  const [jChanges, setJChanges] = useState('');
  const [jReflection, setJReflection] = useState('');
  const [jNext, setJNext] = useState('');
  const [journalSaved, setJournalSaved] = useState(false);

  const switchPlanType = (nextType: 'plant' | 'animal') => {
    setPlanType(nextType);
    const defaultCat =
      nextType === 'plant' ? PLANT_CATEGORIES[0] : ANIMAL_CATEGORIES[0];
    setCategory(defaultCat);
    setSubjectName(
      nextType === 'plant' ? 'Chậu cây nhỏ ở nhà em' : 'Bạn cún / đàn gà nhà em'
    );
    const preset = getStarterPreset(nextType, defaultCat);
    setLivingConditions(preset.livingConditions || '');
    setFoodOrNutrients(preset.foodOrNutrients || '');
    setWaterNeeds(preset.waterNeeds || '');
    setWeatherProtection(preset.weatherProtection || '');
    setHygieneMethod(preset.hygieneMethod || '');
    setSafetyNotes(preset.safetyNotes || '');
    setTrackingMethod(
      preset.trackingMethod ||
        'Quan sát ăn uống, vận động và sự phát triển mỗi ngày.'
    );
    setTasks(
      nextType === 'plant'
        ? [
            { id: 't1', label: 'Tưới nước', timeSlots: ['Sáng'] },
            { id: 't2', label: 'Kiểm tra tình trạng cây', timeSlots: ['Chiều'] },
          ]
        : [
            { id: 't1', label: 'Cho ăn thức ăn phù hợp', timeSlots: ['Sáng', 'Chiều'] },
            { id: 't2', label: 'Thay nước uống sạch', timeSlots: ['Sáng', 'Trưa'] },
          ]
    );
    setCareGoal(
      nextType === 'plant'
        ? 'Giúp cây lớn khỏe, xanh tốt mỗi ngày.'
        : 'Giúp vật nuôi khỏe mạnh, sạch sẽ và vui vẻ mỗi ngày.'
    );
  };

  const handleSelectCategory = (cat: string) => {
    setCategory(cat);
    const preset = getStarterPreset(planType, cat);
    setLivingConditions(preset.livingConditions || '');
    setFoodOrNutrients(preset.foodOrNutrients || '');
    setWaterNeeds(preset.waterNeeds || '');
    setWeatherProtection(preset.weatherProtection || '');
    setHygieneMethod(preset.hygieneMethod || '');
    setSafetyNotes(preset.safetyNotes || '');
    if (preset.trackingMethod) setTrackingMethod(preset.trackingMethod);
    if (!subjectName.trim() || subjectName.includes('nhà em')) {
      setSubjectName(cat);
    }
  };

  const toggleSuggestedTask = (label: string) => {
    const exists = tasks.some((t) => t.label === label);
    if (exists) {
      setTasks((prev) => prev.filter((t) => t.label !== label));
    } else {
      setTasks((prev) => [
        ...prev,
        { id: `t_${Date.now()}_${Math.random()}`, label, timeSlots: ['Sáng'] },
      ]);
    }
  };

  const addCustomTask = () => {
    const trimmed = customTaskInput.trim();
    if (!trimmed) return;
    setTasks((prev) => [
      ...prev,
      { id: `t_${Date.now()}`, label: trimmed, timeSlots: ['Sáng'] },
    ]);
    setCustomTaskInput('');
  };

  const toggleTaskTimeSlot = (taskId: string, slot: TimeSlot) => {
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id !== taskId) return t;
        const has = t.timeSlots.includes(slot);
        const nextSlots = has
          ? t.timeSlots.filter((s) => s !== slot)
          : [...t.timeSlots, slot];
        return {
          ...t,
          timeSlots: nextSlots.length > 0 ? nextSlots : [slot],
        };
      })
    );
  };

  const buildPlanObject = (): CarePlan => ({
    id: `plan_${Date.now()}`,
    type: planType,
    studentName: studentName || 'Nhà khoa học nhí',
    category,
    subjectName: subjectName.trim() || category,
    livingConditions,
    foodOrNutrients,
    waterNeeds,
    weatherProtection,
    hygieneMethod,
    tasks,
    safetyNotes,
    trackingMethod,
    careGoal,
    createdAt: new Date().toLocaleDateString('vi-VN'),
  });

  const handleSavePlan = () => {
    const plan = buildPlanObject();
    onSavePlan(plan);
    setSavedNotice(true);
    soundEngine.playComplete();
    onTriggerBurst('+30 điểm · Đã lưu kế hoạch chăm sóc!');
    onGuideChange(
      'Tuyệt vời! Em hãy thực hiện kế hoạch cùng sự hướng dẫn của người lớn nhé!',
      'celebrating'
    );
    window.setTimeout(() => setSavedNotice(false), 3500);
  };

  const handlePrintPlan = () => {
    window.print();
  };

  const handleDownloadPlan = () => {
    const plan = buildPlanObject();
    const htmlContent = `<!doctype html>
<html lang="vi">
<head><meta charset="utf-8"><title>Kế hoạch chăm sóc - ${plan.subjectName}</title>
<style>
  body { font-family: Arial, sans-serif; padding: 32px; color: #1e293b; max-width: 780px; margin: auto; }
  h1 { color: #2e7d32; margin-bottom: 4px; }
  .meta { color: #475569; margin-bottom: 20px; }
  .box { border: 1px solid #cbd5e1; border-radius: 12px; padding: 16px; margin-bottom: 16px; }
  table { width: 100%; border-collapse: collapse; margin-top: 8px; }
  th, td { border: 1px solid #cbd5e1; padding: 10px; text-align: left; }
  th { background: #f8fafc; }
</style>
</head>
<body>
  <h1>KẾ HOẠCH CHĂM SÓC ${plan.type === 'plant' ? 'CÂY TRỒNG' : 'VẬT NUÔI'}</h1>
  <p class="meta">Nhà khoa học nhí: <strong>${plan.studentName}</strong> · Đối tượng: <strong>${plan.subjectName}</strong> (${plan.category}) · Ngày lập: ${plan.createdAt}</p>
  <div class="box">
    <p><strong>Mục tiêu chăm sóc:</strong> ${plan.careGoal}</p>
    <p><strong>Điều kiện sống phù hợp:</strong> ${plan.livingConditions}</p>
    ${plan.foodOrNutrients ? `<p><strong>Thức ăn phù hợp:</strong> ${plan.foodOrNutrients}</p>` : ''}
    ${plan.waterNeeds ? `<p><strong>Nước uống:</strong> ${plan.waterNeeds}</p>` : ''}
    ${plan.weatherProtection ? `<p><strong>Bảo vệ khi trời nóng/lạnh:</strong> ${plan.weatherProtection}</p>` : ''}
    ${plan.hygieneMethod ? `<p><strong>Cách giữ vệ sinh:</strong> ${plan.hygieneMethod}</p>` : ''}
    <p><strong>Cách theo dõi:</strong> ${plan.trackingMethod}</p>
    <p><strong>Lưu ý an toàn:</strong> ${plan.safetyNotes}</p>
  </div>
  <div class="box">
    <strong>Bảng công việc & thời gian thực hiện</strong>
    <table>
      <thead><tr><th>Công việc cần làm</th><th>Thời gian thực hiện</th></tr></thead>
      <tbody>
        ${plan.tasks.map((t) => `<tr><td>${t.label}</td><td>${t.timeSlots.join(', ')}</td></tr>`).join('')}
      </tbody>
    </table>
  </div>
  <p><em>“Em hãy thực hiện kế hoạch cùng sự hướng dẫn của người lớn và quan sát sự thay đổi của cây trồng hoặc vật nuôi nhé!”</em></p>
</body>
</html>`;

    const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ke-hoach-cham-soc-${plan.type === 'plant' ? 'cay-trong' : 'vat-nuoi'}.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    soundEngine.playSuccess();
  };

  const handleSaveJournal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!jDone.trim() && !jChanges.trim()) return;
    onAddJournal({
      id: `j_${Date.now()}`,
      date: new Date().toLocaleDateString('vi-VN'),
      subjectName: jSubject.trim() || subjectName,
      doneToday: jDone.trim() || 'Quan sát và chăm sóc theo kế hoạch',
      changesObserved: jChanges.trim() || 'Đang theo dõi thêm',
      reflection: jReflection.trim() || 'Cần chăm sóc đều đặn mỗi ngày',
      nextStep: jNext.trim() || 'Tiếp tục quan sát vào ngày mai',
    });
    setJDone('');
    setJChanges('');
    setJReflection('');
    setJNext('');
    setJournalSaved(true);
    soundEngine.playSuccess();
    onTriggerBurst('+10 điểm · Đã ghi nhật ký!');
    window.setTimeout(() => setJournalSaved(false), 3000);
  };

  const suggestedTasks =
    planType === 'plant' ? PLANT_TASK_SUGGESTIONS : ANIMAL_TASK_SUGGESTIONS;

  return (
    <section className="space-y-4">
      {/* Header */}
      <div className="no-print bg-white border border-[#E8E2C8] rounded-3xl p-4 sm:p-5 shadow-sm flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4 min-w-0">
          <img
            src={zoneCreativeWorkshopImg}
            alt="Xưởng sáng tạo lập kế hoạch chăm sóc"
            className="hidden sm:block w-24 h-16 rounded-2xl object-cover border border-[#DDD6FE] shrink-0"
          />
          <div className="min-w-0">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-slate-600 hover:text-slate-900 mb-1"
            >
              <ArrowLeft className="w-4 h-4" />
              Về trang chủ
            </button>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 leading-tight">
              Khu vực 5: Xưởng sáng tạo – Lập kế hoạch chăm sóc
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
              Hoạt động: Em là người chăm sóc chuyên nghiệp — Vận dụng kiến thức vào thực tế gia đình.
            </p>
          </div>
        </div>

        <div className="flex gap-1.5 bg-[#F3F0FF] p-1.5 rounded-2xl border border-[#DDD6FE]">
          <button
            type="button"
            onClick={() => switchPlanType('plant')}
            className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0 ${
              planType === 'plant'
                ? 'bg-[#55B85A] text-white shadow-sm'
                : 'text-slate-700 hover:bg-white'
            }`}
          >
            Lựa chọn A: Cây trồng
          </button>
          <button
            type="button"
            onClick={() => switchPlanType('animal')}
            className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0 ${
              planType === 'animal'
                ? 'bg-[#A78BFA] text-white shadow-sm'
                : 'text-slate-700 hover:bg-white'
            }`}
          >
            Lựa chọn B: Vật nuôi
          </button>
        </div>
      </div>

      {/* Builder + Live Preview (Sticky side-by-side on wide screens) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Form Builder */}
        <div className="no-print lg:col-span-6 bg-white border border-[#E8E2C8] rounded-3xl p-4 sm:p-5 shadow-sm space-y-3.5">
          <h3 className="text-xl font-extrabold text-slate-900">
            1. Thiết kế phiếu kế hoạch
          </h3>

          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
              {planType === 'plant' ? 'Chọn loại cây' : 'Chọn vật nuôi'}
            </p>
            <div className="flex flex-wrap gap-2">
              {(planType === 'plant'
                ? PLANT_CATEGORIES
                : ANIMAL_CATEGORIES
              ).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => handleSelectCategory(cat)}
                  className={`px-3.5 py-2 rounded-xl text-sm font-bold border transition-colors ${
                    category === cat
                      ? 'bg-[#A78BFA] text-white border-[#A78BFA]'
                      : 'bg-[#FFFDF4] text-slate-700 border-slate-200 hover:border-[#A78BFA]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label
              htmlFor="subject-name"
              className="block text-sm font-bold text-slate-800 mb-1"
            >
              {planType === 'plant'
                ? 'Tên cây em muốn chăm sóc'
                : 'Tên vật nuôi'}
            </label>
            <input
              id="subject-name"
              type="text"
              value={subjectName}
              onChange={(e) => setSubjectName(e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#A78BFA]"
            />
          </div>

          <div>
            <label
              htmlFor="living-cond"
              className="block text-sm font-bold text-slate-800 mb-1"
            >
              {planType === 'plant'
                ? 'Cây cần những điều kiện sống nào?'
                : 'Môi trường sống thích hợp'}
            </label>
            <textarea
              id="living-cond"
              rows={2}
              value={livingConditions}
              onChange={(e) => setLivingConditions(e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm focus:outline-none focus:border-[#A78BFA]"
            />
          </div>

          {planType === 'animal' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Thức ăn phù hợp
                </label>
                <input
                  type="text"
                  value={foodOrNutrients}
                  onChange={(e) => setFoodOrNutrients(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Nước uống cần cung cấp
                </label>
                <input
                  type="text"
                  value={waterNeeds}
                  onChange={(e) => setWaterNeeds(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Bảo vệ khi trời nóng / lạnh
                </label>
                <input
                  type="text"
                  value={weatherProtection}
                  onChange={(e) => setWeatherProtection(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Cách giữ vệ sinh
                </label>
                <input
                  type="text"
                  value={hygieneMethod}
                  onChange={(e) => setHygieneMethod(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
            </div>
          )}

          {/* Task cards + Time slots */}
          <div>
            <p className="text-sm font-bold text-slate-800 mb-2">
              Các công việc cần thực hiện & thời gian (Sáng / Trưa / Chiều)
            </p>
            <div className="flex flex-wrap gap-2 mb-3">
              {suggestedTasks.map((label) => {
                const active = tasks.some((t) => t.label === label);
                return (
                  <button
                    key={label}
                    type="button"
                    onClick={() => toggleSuggestedTask(label)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors ${
                      active
                        ? 'bg-[#55B85A] text-white border-[#55B85A]'
                        : 'bg-white text-slate-700 border-slate-200 hover:border-[#55B85A]'
                    }`}
                  >
                    {active ? '✓ ' : '+ '}
                    {label}
                  </button>
                );
              })}
            </div>

            <div className="flex gap-2 mb-3">
              <input
                type="text"
                value={customTaskInput}
                onChange={(e) => setCustomTaskInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    addCustomTask();
                  }
                }}
                placeholder="Thêm công việc khác..."
                className="flex-1 rounded-xl border border-slate-300 px-3 py-2 text-sm"
              />
              <button
                type="button"
                onClick={addCustomTask}
                className="inline-flex items-center gap-1 px-4 py-2 rounded-xl bg-slate-900 text-white text-sm font-bold shrink-0"
              >
                <Plus className="w-4 h-4" /> Thêm
              </button>
            </div>

            <div className="space-y-2">
              {tasks.map((task) => (
                <div
                  key={task.id}
                  className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-xl bg-[#FFFDF4] border border-[#E8E2C8]"
                >
                  <span className="text-sm font-semibold text-slate-800">
                    {task.label}
                  </span>
                  <div className="flex items-center gap-1.5">
                    {(['Sáng', 'Trưa', 'Chiều'] as TimeSlot[]).map((slot) => {
                      const on = task.timeSlots.includes(slot);
                      return (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => toggleTaskTimeSlot(task.id, slot)}
                          className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-colors ${
                            on
                              ? 'bg-[#45B7E8] text-white'
                              : 'bg-white border border-slate-200 text-slate-600'
                          }`}
                        >
                          {slot}
                        </button>
                      );
                    })}
                    <button
                      type="button"
                      onClick={() =>
                        setTasks((prev) => prev.filter((t) => t.id !== task.id))
                      }
                      className="p-1.5 text-slate-400 hover:text-rose-600"
                      aria-label={`Xóa ${task.label}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Những lưu ý khi chăm sóc
              </label>
              <textarea
                rows={2}
                value={safetyNotes}
                onChange={(e) => setSafetyNotes(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Cách theo dõi sự phát triển
              </label>
              <textarea
                rows={2}
                value={trackingMethod}
                onChange={(e) => setTrackingMethod(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Mục tiêu chăm sóc
            </label>
            <input
              type="text"
              value={careGoal}
              onChange={(e) => setCareGoal(e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
        </div>

        {/* Live Output Care Plan Poster */}
        <div className="lg:col-span-6 lg:sticky lg:top-16 space-y-4">
          <div className="print-only-card bg-white border-2 border-[#A78BFA]/60 rounded-3xl p-6 shadow-sm space-y-4">
            <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#7C3AED]">
                  Bản kế hoạch chăm sóc {planType === 'plant' ? 'cây trồng' : 'vật nuôi'}
                </p>
                <h3 className="text-2xl font-extrabold text-slate-900 mt-0.5">
                  {subjectName || category}
                </h3>
                <p className="text-sm text-slate-600 mt-0.5">
                  Học sinh thực hiện: <strong>{studentName || 'Nhà khoa học nhí'}</strong> · Phân loại: {category}
                </p>
              </div>
            </div>

            <div className="space-y-2 text-sm text-slate-800">
              <p>
                <strong>Mục tiêu chăm sóc:</strong> {careGoal}
              </p>
              <p>
                <strong>Điều kiện sống:</strong> {livingConditions}
              </p>
              {planType === 'animal' && (
                <>
                  <p>
                    <strong>Thức ăn & Nước uống:</strong> {foodOrNutrients} · {waterNeeds}
                  </p>
                  <p>
                    <strong>Bảo vệ thời tiết & Vệ sinh:</strong> {weatherProtection} · {hygieneMethod}
                  </p>
                </>
              )}
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                Bảng nhiệm vụ & Thời gian thực hiện
              </p>
              <div className="overflow-x-auto rounded-2xl border border-slate-200">
                <table className="w-full text-sm text-left">
                  <thead className="bg-slate-50 text-slate-700 font-bold">
                    <tr>
                      <th className="px-3.5 py-2.5">Công việc</th>
                      <th className="px-3.5 py-2.5">Thời gian</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {tasks.length === 0 ? (
                      <tr>
                        <td colSpan={2} className="px-3.5 py-3 text-slate-500">
                          Hãy chọn ít nhất 1 nhiệm vụ ở bên trái.
                        </td>
                      </tr>
                    ) : (
                      tasks.map((t) => (
                        <tr key={t.id}>
                          <td className="px-3.5 py-2.5 font-medium text-slate-800">
                            {t.label}
                          </td>
                          <td className="px-3.5 py-2.5 text-slate-700">
                            {t.timeSlots.join(', ')}
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-[#FFFDF4] border border-[#E8E2C8] text-sm space-y-1">
              <p>
                <strong>Ghi chú an toàn:</strong> {safetyNotes}
              </p>
              <p>
                <strong>Theo dõi sự phát triển:</strong> {trackingMethod}
              </p>
            </div>

            <p className="text-sm font-semibold text-[#2E7D32] bg-[#EBF7EC] p-3.5 rounded-2xl">
              “Em hãy thực hiện kế hoạch cùng sự hướng dẫn của người lớn và quan sát sự thay đổi của cây trồng hoặc vật nuôi nhé!”
            </p>
          </div>

          <div className="no-print flex flex-wrap gap-3">
            <button
              type="button"
              onClick={handleSavePlan}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-[#A78BFA] hover:bg-[#8B5CF6] text-white font-display font-bold text-base shadow-sm transition-colors"
            >
              <Save className="w-5 h-5" />
              Lưu kế hoạch (+30 điểm)
            </button>
            <button
              type="button"
              onClick={handlePrintPlan}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-display font-bold text-base shadow-sm transition-colors"
            >
              <Printer className="w-5 h-5" />
              In kế hoạch
            </button>
            <button
              type="button"
              onClick={handleDownloadPlan}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-white border border-slate-300 hover:bg-slate-50 text-slate-800 font-display font-bold text-base transition-colors"
            >
              <Download className="w-5 h-5" />
              Tải kế hoạch (In PDF)
            </button>
          </div>

          {savedNotice && (
            <div className="no-print p-3.5 rounded-2xl bg-[#EBF7EC] border border-[#A7DFAA] text-sm font-bold text-[#1E5622] flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5" />
              Đã lưu kế hoạch vào hồ sơ học tập của em! (Tổng số kế hoạch: {carePlans.length})
            </div>
          )}
        </div>
      </div>

      {/* Nhật ký nhà khoa học nhí */}
      <div className="no-print bg-white border border-[#E8E2C8] rounded-3xl p-5 sm:p-6 shadow-sm space-y-5">
        <div className="flex items-center gap-2.5">
          <BookOpen className="w-6 h-6 text-[#55B85A]" />
          <div>
            <h3 className="text-xl font-extrabold text-slate-900">
              Nhật ký nhà khoa học nhí
            </h3>
            <p className="text-sm text-slate-600">
              Ghi lại kết quả thực hành chăm sóc và quan sát hằng ngày của em.
            </p>
          </div>
        </div>

        <form onSubmit={handleSaveJournal} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5 items-end">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Đối tượng em theo dõi hôm nay
            </label>
            <input
              type="text"
              value={jSubject}
              onChange={(e) => setJSubject(e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Hôm nay em đã làm gì?
            </label>
            <input
              type="text"
              value={jDone}
              onChange={(e) => setJDone(e.target.value)}
              placeholder="Ví dụ: Em đã tưới nước vào buổi sáng..."
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Cây hoặc vật nuôi có thay đổi như thế nào?
            </label>
            <input
              type="text"
              value={jChanges}
              onChange={(e) => setJChanges(e.target.value)}
              placeholder="Ví dụ: Cây ra thêm 2 lá non màu xanh tươi..."
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Em nhận thấy điều gì?
            </label>
            <input
              type="text"
              value={jReflection}
              onChange={(e) => setJReflection(e.target.value)}
              placeholder="Ví dụ: Khi đủ sáng và đủ nước cây lớn rất nhanh..."
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Ngày mai em sẽ làm gì tiếp theo?
            </label>
            <input
              type="text"
              value={jNext}
              onChange={(e) => setJNext(e.target.value)}
              placeholder="Ví dụ: Kiểm tra độ ẩm đất và nhổ cỏ nhỏ..."
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
            />
          </div>
          <div className="sm:col-span-2 lg:col-span-5 flex flex-wrap items-center gap-3">
            <button
              type="submit"
              className="px-5 py-2.5 rounded-2xl bg-[#55B85A] hover:bg-[#449D49] text-white font-display font-bold text-sm shadow-sm"
            >
              Lưu nhật ký hôm nay
            </button>
            {journalSaved && (
              <span className="text-sm font-bold text-[#2E7D32]">
                Đã lưu vào nhật ký!
              </span>
            )}
          </div>
        </form>

        {journalEntries.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3 pt-2">
            {journalEntries.map((entry) => (
              <div
                key={entry.id}
                className="p-4 rounded-2xl bg-[#FFFDF4] border border-[#E8E2C8] text-sm space-y-1"
              >
                <p className="font-bold text-slate-900">
                  {entry.subjectName} · <span className="text-slate-500 font-normal">{entry.date}</span>
                </p>
                <p><strong>Đã làm:</strong> {entry.doneToday}</p>
                <p><strong>Thay đổi:</strong> {entry.changesObserved}</p>
                <p><strong>Nhận xét:</strong> {entry.reflection}</p>
                <p><strong>Ngày mai:</strong> {entry.nextStep}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="no-print flex justify-end">
        <button
          type="button"
          onClick={onGoSummary}
          className="px-6 py-3 rounded-2xl bg-[#FFD34E] hover:bg-[#F5C229] text-slate-900 font-display font-bold text-base shadow-sm"
        >
          Xem Màn hình Tổng kết & Thành tích →
        </button>
      </div>
    </section>
  );
};
