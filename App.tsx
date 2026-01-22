
import React, { useState, useEffect, useRef, useMemo } from 'react';
import { HomeworkAssignment, AppView, DigitizedOutput, HomeworkItem, MainTab } from './types';
import { digitizeHomework } from './services/geminiService';

// Icons
const PlusIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>;
const MicIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" /></svg>;
const CameraIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" /></svg>;
const PhotoIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>;
const ClockIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 inline mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>;
const CheckCircleIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414-1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>;
const SparklesIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-yellow-500" viewBox="0 0 20 20" fill="currentColor"><path d="M5 2a1 1 0 011 1v1h1a1 1 0 010 2H6v1a1 1 0 11-2 0V6H3a1 1 0 010-2h1V3a1 1 0 011-1zm12 9a1 1 0 011 1v1h1a1 1 0 110 2h-1v1a1 1 0 11-2 0v-1h-1a1 1 0 110-2h1v-1a1 1 0 011-1zM5 12a1 1 0 011 1v1h1a1 1 0 110 2H6v1a1 1 0 11-2 0v-1H3a1 1 0 110-2h1v-1a1 1 0 011-1z" /></svg>;
const ChevronDownIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" /></svg>;
const ChevronUpIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 15l7-7 7 7" /></svg>;
const ChevronLeftIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" /></svg>;
const ChevronRightIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" /></svg>;
const UserGroupIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>;
const ExclamationIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>;
const LogoutIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>;
const UserCircleIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0zm6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>;
const ChartBarIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>;
const HomeIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>;
const DevicePhoneIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>;
const DocumentTextIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>;
const IdentificationIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4zm0 0c1.306 0 2.417.835 2.83 2M9 14a3.001 3.001 0 00-2.83 2M15 11h3m-3 4h2" /></svg>;
const SparklesTinyIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M5 2a1 1 0 011 1v1h1a1 1 0 010 2H6v1a1 1 0 11-2 0V6H3a1 1 0 010-2h1V3a1 1 0 011-1zm12 9a1 1 0 011 1v1h1a1 1 0 110 2h-1v1a1 1 0 11-2 0v-1h-1a1 1 0 110-2h1v-1a1 1 0 011-1zM5 12a1 1 0 011 1v1h1a1 1 0 110 2H6v1a1 1 0 11-2 0v-1H3a1 1 0 110-2h1v-1a1 1 0 011-1z" clipRule="evenodd" /></svg>;

const SUBJECT_COLORS: { [key: string]: string } = {
  "语文": "bg-rose-500",
  "数学": "bg-indigo-500",
  "英语": "bg-emerald-500",
  "物理": "bg-amber-500",
  "化学": "bg-cyan-500",
  "生物": "bg-lime-500",
  "历史": "bg-orange-500",
  "地理": "bg-teal-500",
  "政治": "bg-rose-700"
};

const WEEKDAYS = ["日", "一", "二", "三", "四", "五", "六"];

const HeartbeatAnimation = () => (
  <div className="relative w-64 h-32 flex items-center justify-center overflow-hidden">
    <svg className="w-full h-full text-indigo-500 opacity-60" viewBox="0 0 200 60" preserveAspectRatio="none">
      <path
        className="ecg-path"
        d="M0,30 L60,30 L65,20 L75,45 L85,5 L95,55 L105,30 L115,30 L120,25 L125,35 L130,30 L200,30"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
    <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-transparent to-slate-900 pointer-events-none"></div>
  </div>
);

const getLocalTodayStr = () => {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

export default function App() {
  const todayStr = useMemo(() => getLocalTodayStr(), []);

  const [view, setView] = useState<AppView>('history');
  const [activeTab, setActiveTab] = useState<MainTab>('publish');
  const [assignments, setAssignments] = useState<HomeworkAssignment[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingMsg, setProcessingMsg] = useState("正在数字化处理中...");
  const [previewData, setPreviewData] = useState<DigitizedOutput | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [showImageSourceSelector, setShowImageSourceSelector] = useState(false);
  
  const [phoneNumber, setPhoneNumber] = useState("18112940071");
  const [otpCode, setOtpCode] = useState("");
  const [countdown, setCountdown] = useState(0);

  const [showPhoneModal, setShowPhoneModal] = useState(false);
  const [phoneStep, setPhoneStep] = useState<'input' | 'verify' | 'success'>('input');
  const [tempNewPhone, setTempNewPhone] = useState("");

  const [currentSubject, setCurrentSubject] = useState<string>("语文");
  const [teacherName, setTeacherName] = useState<string>("王国峰");
  const [teacherAvatar, setTeacherAvatar] = useState<string | null>(null);
  const [teacherClasses, setTeacherClasses] = useState<string[]>(["3年级1班", "3年级2班", "3年级3班"]);
  
  const [filterDate, setFilterDate] = useState<string>(todayStr);
  const [isCalendarExpanded, setIsCalendarExpanded] = useState(false);
  const [selectedClassFilter, setSelectedClassFilter] = useState<string>("3年级1班");
  const [publishTargetClasses, setPublishTargetClasses] = useState<string[]>([]);
  
  const [viewDate, setViewDate] = useState<Date>(new Date(filterDate));
  
  const [userRole, setUserRole] = useState<'teacher' | 'parent'>('teacher');

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const dateStripRef = useRef<HTMLDivElement>(null);
  const dateRefs = useRef<{ [key: string]: HTMLButtonElement | null }>({});
  
  const cameraInputRef = useRef<HTMLInputElement>(null);
  const galleryInputRef = useRef<HTMLInputElement>(null);
  const avatarInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const savedAssignments = localStorage.getItem('hw_v6_assignments');
    const savedProfile = localStorage.getItem('hw_v6_profile');
    if (savedAssignments) setAssignments(JSON.parse(savedAssignments));
    if (savedProfile) {
      const profile = JSON.parse(savedProfile);
      if (profile.subject) setCurrentSubject(profile.subject);
      if (profile.name) setTeacherName(profile.name);
      if (profile.avatar) setTeacherAvatar(profile.avatar);
      if (profile.phoneNumber) setPhoneNumber(profile.phoneNumber);
      if (profile.classes && profile.classes.length > 0) {
        setTeacherClasses(profile.classes);
        setSelectedClassFilter(profile.classes[0]);
      }
    }
  }, []);

  useEffect(() => {
    let timer: any;
    if (countdown > 0) timer = setInterval(() => setCountdown(prev => prev - 1), 1000);
    return () => clearInterval(timer);
  }, [countdown]);

  useEffect(() => {
    localStorage.setItem('hw_v6_assignments', JSON.stringify(assignments));
  }, [assignments]);

  const saveProfile = (updates: any = {}) => {
    const profile = JSON.parse(localStorage.getItem('hw_v6_profile') || '{}');
    const newProfile = { ...profile, subject: currentSubject, name: teacherName, classes: teacherClasses, avatar: teacherAvatar, phoneNumber: phoneNumber, ...updates };
    localStorage.setItem('hw_v6_profile', JSON.stringify(newProfile));
  };

  useEffect(() => { saveProfile(); }, [teacherAvatar, currentSubject, teacherName, teacherClasses, phoneNumber]);

  useEffect(() => {
    if (view === 'history' && !isCalendarExpanded && activeTab === 'publish') {
      const timer = setTimeout(() => {
        if (dateRefs.current[filterDate]) {
          dateRefs.current[filterDate]?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
        }
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [filterDate, view, isCalendarExpanded, activeTab]);

  useEffect(() => { if (isCalendarExpanded) setViewDate(new Date(filterDate)); }, [isCalendarExpanded, filterDate]);

  useEffect(() => {
    if (view === 'preview') {
      if (selectedClassFilter) setPublishTargetClasses([selectedClassFilter]);
      else setPublishTargetClasses([...teacherClasses]);
    }
  }, [view, teacherClasses, selectedClassFilter]);

  const dateStripItems = useMemo(() => {
    const items = [];
    const baseDate = new Date();
    for (let i = -15; i <= 15; i++) {
      const d = new Date();
      d.setDate(baseDate.getDate() + i);
      const dStr = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      const hasAssignment = assignments.some(a => a.dateStr === dStr && a.classes.includes(selectedClassFilter));
      items.push({ full: dStr, day: d.getDate(), weekday: WEEKDAYS[d.getDay()], isToday: dStr === todayStr, hasAssignment });
    }
    return items;
  }, [todayStr, assignments, selectedClassFilter]);

  const calendarDays = useMemo(() => {
    const year = viewDate.getFullYear();
    const month = viewDate.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const lastDate = new Date(year, month + 1, 0).getDate();
    const days = [];
    for (let i = 0; i < firstDay; i++) days.push(null);
    for (let i = 1; i <= lastDate; i++) {
      const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(i).padStart(2, '0')}`;
      const hasAssignment = assignments.some(a => a.dateStr === dateStr && a.classes.includes(selectedClassFilter));
      days.push({ day: i, dateStr, hasAssignment });
    }
    return days;
  }, [viewDate, assignments, selectedClassFilter]);

  const publishedSubjectsData = useMemo(() => {
    const dailyAssignments = assignments.filter(a => a.dateStr === filterDate && a.classes.includes(selectedClassFilter));
    const uniqueSubjects = Array.from(new Set(dailyAssignments.map(a => a.subject)));
    const totalTime = dailyAssignments.reduce((sum, a) => sum + a.totalEstimatedTime, 0);
    return { subjects: uniqueSubjects, totalTime };
  }, [filterDate, assignments, selectedClassFilter]);

  const handleToggleClass = (cls: string) => {
    setPublishTargetClasses(prev => prev.includes(cls) ? prev.filter(c => c !== cls) : [...prev, cls]);
  };

  const handlePublish = () => {
    if (!previewData || publishTargetClasses.length === 0) return;
    const dateStr = getLocalTodayStr();
    let updatedAssignments = assignments.map(a => {
      if (a.dateStr === dateStr && a.teacherName === teacherName && a.subject === currentSubject) return { ...a, classes: a.classes.filter(c => !publishTargetClasses.includes(c)) };
      return a;
    }).filter(a => a.classes.length > 0);
    const newAssignment: HomeworkAssignment = { 
        ...previewData, 
        id: Date.now().toString(), 
        timestamp: Date.now(), 
        dateStr, 
        status: 'published', 
        sourceType: 'text', 
        teacherName, 
        subject: currentSubject, 
        classes: publishTargetClasses, 
        description: previewData.description
    };
    setAssignments([newAssignment, ...updatedAssignments]);
    setView('history');
    setPreviewData(null);
    setFilterDate(dateStr);
  };

  const handleFileCapture = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsProcessing(true);
    setShowImageSourceSelector(false);
    try {
      const reader = new FileReader();
      reader.onloadend = async () => {
        const base64 = (reader.result as string).split(',')[1];
        const result = await digitizeHomework({ imageBase64: base64, mimeType: file.type, currentSubject }, (msg) => setProcessingMsg(msg));
        setPreviewData(result);
        setView('preview');
        setIsProcessing(false);
      };
      reader.readAsDataURL(file);
    } catch (error) { setIsProcessing(false); }
  };

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      const chunks: Blob[] = [];
      mediaRecorder.ondataavailable = (e) => { if (e.data.size > 0) chunks.push(e.data); };
      mediaRecorder.onstop = async () => {
        const audioBlob = new Blob(chunks, { type: 'audio/webm' });
        setIsProcessing(true);
        setProcessingMsg("正在录音识别并数字化处理...");
        const reader = new FileReader();
        reader.onloadend = async () => {
          try {
            const base64 = (reader.result as string).split(',')[1];
            const result = await digitizeHomework({ audioBase64: base64, audioMimeType: 'audio/webm', currentSubject }, (msg) => setProcessingMsg(msg));
            setPreviewData(result);
            setView('preview');
          } catch (error) { alert("语音识别失败。"); }
          finally { setIsProcessing(false); }
        };
        reader.readAsDataURL(audioBlob);
        stream.getTracks().forEach(track => track.stop());
      };
      mediaRecorder.start();
      setIsRecording(true);
    } catch (err) { alert("无法访问麦克风。"); }
  };

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => { setTeacherAvatar(reader.result as string); };
    reader.readAsDataURL(file);
  };

  const requestPhoneOtp = () => {
    if (!/^\d{11}$/.test(tempNewPhone)) {
      alert("请输入有效的11位手机号");
      return;
    }
    setCountdown(60);
    setPhoneStep('verify');
  };

  const submitNewPhone = () => {
    if (!otpCode || otpCode.length < 4) {
      alert("请输入有效的验证码");
      return;
    }
    setPhoneNumber(tempNewPhone);
    setPhoneStep('success');
    saveProfile({ phoneNumber: tempNewPhone });
    setTimeout(() => {
      setShowPhoneModal(false);
      setPhoneStep('input');
      setOtpCode("");
      setTempNewPhone("");
    }, 1500);
  };

  const logout = () => {
    if (window.confirm("确定要退出登录并清除个人设置吗？")) {
      localStorage.removeItem('hw_v6_profile');
      setTeacherName("王国峰");
      setCurrentSubject("语文");
      setTeacherAvatar(null);
      setPhoneNumber("18112940071");
      setTeacherClasses(["3年级1班", "3年级2班", "3年级3班"]);
      setSelectedClassFilter("3年级1班");
      setActiveTab('publish');
      setView('history');
    }
  };

  const filteredAssignments = assignments.filter(a => a.dateStr === filterDate && a.classes.includes(selectedClassFilter));
  const todayExistsForSelectedClass = assignments.some(a => a.dateStr === todayStr && a.teacherName === teacherName && a.subject === currentSubject && a.classes.includes(selectedClassFilter));

  const maskPhoneNumber = (num: string) => {
    if (!num) return "";
    return num.replace(/(\d{3})\d{4}(\d{4})/, '$1****$2');
  };

  const updatePreviewItemRequirement = (index: number, val: string) => {
    if (!previewData) return;
    const newItems = [...previewData.items];
    newItems[index] = { ...newItems[index], requirements: val };
    setPreviewData({ ...previewData, items: newItems });
  };

  return (
    <div className="min-h-screen flex flex-col max-w-md mx-auto bg-slate-50 shadow-2xl relative font-sans overflow-hidden">
      {/* Header */}
      <header className="bg-indigo-700 text-white px-6 py-5 sticky top-0 z-[60] shadow-lg rounded-b-[2rem]">
        <div className="flex justify-between items-center relative">
          <div className="cursor-pointer group">
            <h1 className="text-xl font-extrabold tracking-tight group-hover:text-indigo-200 transition-colors">
              {activeTab === 'publish' ? `智习助手 · ${currentSubject}` : activeTab === 'analysis' ? '作业学情分析' : '个人中心'}
            </h1>
            <p className="text-[10px] text-indigo-200 mt-0.5 opacity-80 uppercase tracking-widest font-bold">
              {activeTab === 'publish' ? '数字化作业专家' : activeTab === 'analysis' ? '数据驱动教学' : '账户与设置'}
            </p>
          </div>
          {view === 'preview' && activeTab === 'publish' && (
            <button onClick={() => { setView('history'); setPreviewData(null); }} className="bg-white/10 px-3 py-1.5 rounded-xl text-[10px] font-black uppercase border border-white/10">取消预览</button>
          )}
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto pb-32">
        {/* TAB 1: PUBLISH HOMEWORK */}
        {activeTab === 'publish' && (
          <>
            {view === 'history' && (
              <div className="animate-in fade-in duration-500">
                <div className="bg-white px-5 py-3 flex space-x-2 overflow-x-auto no-scrollbar border-b border-slate-50 sticky top-0 z-20">
                  {teacherClasses.map(c => (
                    <button key={c} onClick={() => setSelectedClassFilter(c)} className={`px-4 py-2 rounded-full text-xs font-black transition-all whitespace-nowrap flex items-center space-x-1.5 ${selectedClassFilter === c ? 'bg-indigo-600 text-white shadow-md' : 'bg-slate-50 text-slate-400'}`}>
                      <span>{c}</span>
                      <span className={`w-1.5 h-1.5 rounded-full ${assignments.some(a => a.dateStr === filterDate && a.subject === currentSubject && a.classes.includes(c)) ? (selectedClassFilter === c ? 'bg-white' : 'bg-emerald-500') : 'bg-slate-200'}`}></span>
                    </button>
                  ))}
                </div>

                <div className="bg-white">
                  <div className="flex justify-between items-center px-5 pt-4 pb-0">
                    <span className="text-[11px] font-black text-slate-400 uppercase tracking-[0.1em] pl-0.5">
                      {filterDate.split('-')[0]}年 {parseInt(filterDate.split('-')[1])}月
                    </span>
                    {filterDate !== todayStr && (
                      <button 
                        onClick={() => { setFilterDate(todayStr); setViewDate(new Date(todayStr)); }}
                        className="bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border border-indigo-100 shadow-sm active:scale-95 transition-all flex items-center animate-in-fade"
                      >
                        <SparklesTinyIcon />
                        <span className="ml-1">返回今天</span>
                      </button>
                    )}
                  </div>

                  <div className="flex items-center px-4 py-3 relative">
                    <div ref={dateStripRef} className="flex-1 overflow-x-auto whitespace-nowrap no-scrollbar flex items-center space-x-2 pr-4">
                      {dateStripItems.map((item, i) => (
                        <button 
                          key={i} 
                          ref={el => { dateRefs.current[item.full] = el; }} 
                          onClick={() => setFilterDate(item.full)} 
                          className={`flex flex-col items-center justify-center min-w-[56px] py-2.5 rounded-2xl transition-all relative ${filterDate === item.full ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-100' : 'bg-slate-50 text-slate-400'}`}
                        >
                          <span className="text-[10px] font-bold mb-0.5">{item.weekday}</span>
                          <span className="text-sm font-black tracking-tight">{item.isToday ? '今' : item.day}</span>
                          {item.hasAssignment && (
                            <span className={`absolute bottom-1 w-1 h-1 rounded-full ${filterDate === item.full ? 'bg-white' : 'bg-indigo-400'}`}></span>
                          )}
                        </button>
                      ))}
                    </div>
                    
                    <div className="flex items-center space-x-2 shrink-0">
                      <button 
                        onClick={() => setIsCalendarExpanded(!isCalendarExpanded)} 
                        className={`w-12 h-14 flex items-center justify-center rounded-2xl border transition-all ${isCalendarExpanded ? 'bg-indigo-50 border-indigo-100 text-indigo-600' : 'bg-indigo-50/50 border-indigo-100/50 text-indigo-600 shadow-sm'}`}
                      >
                        {isCalendarExpanded ? <ChevronUpIcon /> : <ChevronDownIcon />}
                      </button>
                    </div>
                  </div>

                  {isCalendarExpanded && (
                    <div className="px-5 pb-6 border-b border-slate-50 animate-in-slide">
                      <div className="flex justify-between items-center py-4 mb-4">
                        <button onClick={() => { const d = new Date(viewDate); d.setMonth(d.getMonth()-1); setViewDate(d); }} className="w-9 h-9 flex items-center justify-center bg-white rounded-full shadow-sm border border-slate-50 text-slate-400"><ChevronLeftIcon /></button>
                        <div className="flex flex-col items-center">
                          <span className="text-sm font-black text-slate-700 tracking-wider">{viewDate.getFullYear()}年 {viewDate.getMonth() + 1}月</span>
                          {viewDate.getMonth() !== new Date(todayStr).getMonth() && (
                            <button onClick={() => setViewDate(new Date(todayStr))} className="text-[9px] font-black text-indigo-400 uppercase mt-1">回到本月</button>
                          )}
                        </div>
                        <button onClick={() => { const d = new Date(viewDate); d.setMonth(d.getMonth()+1); setViewDate(d); }} className="w-9 h-9 flex items-center justify-center bg-white rounded-full shadow-sm border border-slate-50 text-slate-400"><ChevronRightIcon /></button>
                      </div>
                      <div className="grid grid-cols-7 gap-2 text-center mb-4">
                        {WEEKDAYS.map(w => <span key={w} className="text-[11px] font-black text-slate-300">{w}</span>)}
                      </div>
                      <div className="grid grid-cols-7 gap-y-3 gap-x-2">
                        {calendarDays.map((day, i) => day ? (
                          <button 
                            key={i} 
                            onClick={() => { setFilterDate(day.dateStr); }} 
                            className={`h-11 rounded-xl flex flex-col items-center justify-center transition-all relative ${filterDate === day.dateStr ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200' : 'text-slate-600 font-bold'}`}
                          >
                            <span className="text-xs">{day.day}</span>
                            {day.hasAssignment && <span className={`absolute bottom-1 w-1 h-1 rounded-full ${filterDate === day.dateStr ? 'bg-white' : 'bg-indigo-400'}`}></span>}
                          </button>
                        ) : <div key={i} className="h-11"></div>)}
                      </div>
                    </div>
                  )}

                  <div className="px-5 py-2 pb-4">
                    <div className="bg-slate-50/80 border border-slate-100 rounded-full px-4 py-2.5 flex items-center justify-between">
                      <div className="flex items-center space-x-4 overflow-x-auto no-scrollbar">
                        {publishedSubjectsData.subjects.length > 0 ? (
                          publishedSubjectsData.subjects.map(sub => (
                            <div key={sub} className="flex items-center space-x-1.5 shrink-0">
                              <span className={`w-1.5 h-1.5 rounded-full ${SUBJECT_COLORS[sub] || 'bg-slate-400'}`}></span>
                              <span className="text-xs font-black text-slate-700">{sub}</span>
                            </div>
                          ))
                        ) : (
                          <span className="text-xs font-bold text-slate-300 tracking-tight">暂无已发布作业</span>
                        )}
                      </div>
                      <div className="flex items-center space-x-1 pl-3 border-l border-slate-200">
                        <span className="text-[10px] font-bold text-slate-400">预计耗时</span>
                        <span className="text-xs font-black text-slate-700">{publishedSubjectsData.totalTime}</span>
                        <span className="text-[10px] font-bold text-slate-400">分</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="px-5 py-6 space-y-6">
                  {filteredAssignments.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-24 text-slate-300">
                      <div className="w-24 h-24 bg-white rounded-[2.5rem] flex items-center justify-center mb-6 shadow-sm border border-slate-100/50"><PlusIcon /></div>
                      <p className="text-sm font-bold text-slate-400 tracking-tight">{selectedClassFilter} 暂无布置记录</p>
                    </div>
                  ) : (
                    filteredAssignments.map((item, idx) => (
                      <div key={item.id} className={`animate-in bg-white rounded-[2.2rem] p-7 shadow-sm border transition-all relative ${item.subject === currentSubject && item.teacherName === teacherName ? 'border-indigo-400/30' : 'border-slate-100'}`}>
                        <div className="flex justify-between items-start mb-5 relative z-10">
                          <div className="flex flex-col space-y-1.5">
                            <div className="flex items-center space-x-3">
                              <span className={`text-[10px] font-black uppercase tracking-widest px-3.5 py-1.5 rounded-xl border ${item.subject === currentSubject && item.teacherName === teacherName ? 'text-indigo-600 bg-indigo-50 border-indigo-100' : 'text-slate-500 bg-slate-50'}`}>{item.subject}</span>
                              <span className="text-[10px] font-bold text-slate-400">{item.teacherName} 老师</span>
                            </div>
                            <div className="flex items-center text-[9px] text-slate-300 font-bold px-1">
                               <ClockIcon />
                               <span className="ml-1 tracking-wider">布置于 {new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false })}</span>
                            </div>
                          </div>
                        </div>
                        
                        <div className="space-y-4">
                          <div className="space-y-2.5">
                            {item.items.map((subItem, idx) => (
                              <div key={idx} className="flex flex-col space-y-2 bg-slate-50/50 p-3 rounded-2xl">
                                <div className="flex items-start justify-between text-[11px] text-slate-700 font-medium">
                                  <div className="flex-1 pr-4 flex"><span className="mr-1.5 shrink-0 text-slate-300">•</span><span className="leading-relaxed break-words">{subItem.task}</span></div>
                                  <span className="whitespace-nowrap font-black text-slate-400">{subItem.minutes}m</span>
                                </div>
                                {subItem.requirements && (
                                  <div className="pl-4 py-1 border-l border-slate-200">
                                    <p className="text-[10px] text-slate-400 leading-relaxed italic">{subItem.requirements}</p>
                                  </div>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="pt-4 mt-4 border-t border-slate-50 flex items-center justify-between text-[10px] font-black text-slate-400">
                           <div className="flex items-center space-x-2"><ClockIcon /><span>预计耗时 {item.totalEstimatedTime} 分钟</span></div>
                           <div className="px-2 py-0.5 bg-emerald-50 text-emerald-600 rounded">已发布</div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
            {view === 'capture' && (
              <div className="flex flex-col h-full space-y-12 py-12 px-6 animate-in fade-in duration-500">
                <div className="text-center space-y-4">
                  <div className="inline-flex p-5 bg-white rounded-[2rem] shadow-xl border border-indigo-50 text-indigo-600 animate-bounce"><SparklesIcon /></div>
                  <h2 className="text-3xl font-black text-slate-800 tracking-tighter">布置 {currentSubject} 作业</h2>
                  <p className="text-slate-400 text-sm font-bold leading-relaxed max-w-xs mx-auto opacity-70">点击下方按钮开始录入作业信息</p>
                </div>
                
                <div className="grid grid-cols-2 gap-5 px-2">
                  <button 
                    onClick={isRecording ? () => { mediaRecorderRef.current?.stop(); setIsRecording(false); } : startRecording} 
                    className={`aspect-square flex flex-col items-center justify-center p-6 border-2 transition-all group rounded-[3rem] ${isRecording ? 'bg-rose-50 border-rose-400 scale-[0.98]' : 'bg-white border-emerald-100 hover:border-emerald-300 shadow-xl shadow-emerald-50/40'}`}
                  >
                    <div className={`p-6 rounded-[2rem] mb-4 shrink-0 ${isRecording ? 'bg-rose-500 text-white animate-pulse' : 'bg-emerald-500 text-white group-hover:scale-110 transition-transform'}`}>
                      <MicIcon />
                    </div>
                    <span className={`block font-black text-lg tracking-tight ${isRecording ? 'text-rose-800' : 'text-slate-800'}`}>
                      {isRecording ? '正在识别' : '语音录入'}
                    </span>
                    <p className="text-slate-400 text-[9px] font-bold mt-2 opacity-60">更快捷</p>
                  </button>

                  <button 
                    onClick={() => setShowImageSourceSelector(true)} 
                    className="aspect-square flex flex-col items-center justify-center p-6 bg-indigo-600 rounded-[3rem] active:scale-95 transition-all shadow-2xl shadow-indigo-200/60 group"
                  >
                    <div className="bg-white/20 text-white p-6 rounded-[2rem] mb-4 shrink-0 group-hover:scale-110 transition-transform">
                      <CameraIcon />
                    </div>
                    <span className="block font-black text-white text-lg tracking-tight">相机拍摄</span>
                    <p className="text-indigo-100/70 text-[9px] font-bold mt-2 opacity-60">更直观</p>
                  </button>
                </div>
                
                <div className="pt-4 text-center">
                   <p className="text-[10px] text-slate-300 font-bold tracking-widest uppercase">AI 作业助理将自动为您规划学时</p>
                </div>

                <input ref={cameraInputRef} type="file" accept="image/*" capture="environment" className="hidden" onChange={handleFileCapture} />
                <input ref={galleryInputRef} type="file" accept="image/*" className="hidden" onChange={handleFileCapture} />
              </div>
            )}
            {view === 'preview' && previewData && (
              <div className="h-full flex flex-col animate-in fade-in duration-500 px-6 pt-6 pb-16 overflow-y-auto">
                {previewData.isMismatch ? (
                  <div className="bg-white rounded-[2.5rem] p-10 shadow-2xl border border-rose-100 flex flex-col items-center text-center">
                    <div className="w-24 h-24 bg-rose-50 text-rose-500 rounded-[2.5rem] flex items-center justify-center mb-8 shadow-inner">
                      <ExclamationIcon />
                    </div>
                    <h3 className="text-2xl font-black text-slate-800 mb-4">作业学科不匹配</h3>
                    <p className="text-slate-500 text-sm font-medium leading-relaxed mb-8">
                      您当前的任教科目是 <span className="text-indigo-600 font-black">“{currentSubject}”</span>，但系统识别到该作业属于 <span className="text-rose-500 font-black">“{previewData.detectedSubject || '其他学科'}”</span>。
                    </p>
                    <div className="w-full space-y-4">
                      <button 
                        onClick={() => { setPreviewData(null); setView('capture'); }}
                        className="w-full py-5 bg-rose-500 text-white rounded-3xl font-black text-lg shadow-xl shadow-rose-100 active:scale-95 transition-all"
                      >
                        重新发布
                      </button>
                      <button 
                        onClick={() => { setPreviewData(null); setView('history'); }}
                        className="w-full py-5 bg-slate-50 text-slate-400 rounded-3xl font-black text-sm active:scale-95 transition-all"
                      >
                        回到首页
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="bg-white rounded-[2.5rem] p-9 shadow-2xl border border-slate-100 relative overflow-hidden">
                      <div className="flex items-center space-x-2 mb-6"><div className="h-2.5 w-10 bg-indigo-600 rounded-full"></div><span className="text-[10px] font-black text-indigo-600 uppercase tracking-[0.2em]">{previewData.subject} 作业预览</span></div>
                      
                      <div className="space-y-6">
                        <div className="p-5 bg-indigo-50/50 rounded-3xl border border-indigo-100/50">
                          <div className="flex items-center space-x-2 mb-4 text-indigo-600"><UserGroupIcon /><span className="text-[10px] font-black uppercase tracking-widest">选择发布班级</span></div>
                          <div className="flex flex-wrap gap-2">
                            {teacherClasses.map(cls => (
                              <button key={cls} onClick={() => handleToggleClass(cls)} className={`px-4 py-2 rounded-xl text-xs font-black transition-all border ${publishTargetClasses.includes(cls) ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white text-slate-400 border-slate-100'}`}>{cls}</button>
                            ))}
                          </div>
                        </div>

                        <div className="space-y-4">
                          <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block pl-2">数字化作业清单</label>
                          {previewData.items.map((item, i) => (
                            <div key={i} className="flex flex-col space-y-3 p-5 bg-slate-50/80 rounded-3xl border border-slate-100/50 transition-all focus-within:ring-2 focus-within:ring-indigo-100">
                              <div className="flex items-start justify-between">
                                <span className="text-sm font-black text-slate-700 leading-relaxed pr-4 flex-1">{item.task}</span>
                                <div className="px-3 py-1 bg-white rounded-xl shadow-sm text-[10px] font-black text-indigo-600 shrink-0">{item.minutes}m</div>
                              </div>
                              <div className="relative group">
                                <div className="absolute left-3 top-3.5 text-slate-300 group-focus-within:text-indigo-400 transition-colors">
                                  <DocumentTextIcon />
                                </div>
                                <textarea 
                                  className="w-full bg-white/70 rounded-2xl p-3 pl-10 text-[11px] text-slate-600 leading-relaxed border border-slate-200/50 focus:outline-none focus:ring-1 focus:ring-indigo-300 transition-all min-h-[60px] shadow-sm resize-none placeholder:text-slate-300"
                                  value={item.requirements || ""}
                                  onChange={(e) => updatePreviewItemRequirement(i, e.target.value)}
                                  placeholder="添加该项作业的具体要求 (可选)..."
                                />
                              </div>
                            </div>
                          ))}
                        </div>

                        <div className="p-7 rounded-[2.5rem] bg-indigo-700 text-white flex items-center justify-between shadow-xl shadow-indigo-100">
                          <div>
                            <label className="text-[10px] font-black text-indigo-200 uppercase tracking-[0.3em] block mb-1 opacity-80">预计总用时</label>
                            <div className="flex items-baseline"><span className="text-4xl font-black">{previewData.totalEstimatedTime}</span><span className="text-[10px] ml-2 font-black uppercase opacity-60">分钟</span></div>
                          </div>
                          <div className="bg-white/10 p-4 rounded-full backdrop-blur-md"><ClockIcon /></div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex flex-col space-y-4 pt-8">
                      <button onClick={handlePublish} className="w-full py-6 bg-indigo-700 text-white rounded-[2.5rem] font-black text-xl shadow-2xl active:scale-90 transition-all">确认发布至 {publishTargetClasses.length} 个班级</button>
                      <button onClick={() => { setPreviewData(null); setView('capture'); }} className="w-full bg-white text-slate-500 border-2 border-slate-100 py-6 rounded-[2.5rem] font-black text-lg active:scale-90 transition-all">返回重录 / 重拍</button>
                    </div>
                  </>
                )}
              </div>
            )}
          </>
        )}

        {/* TAB 2: ANALYSIS DASHBOARD */}
        {activeTab === 'analysis' && (
          <div className="p-6 space-y-8 animate-in fade-in duration-500">
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white p-6 rounded-[2.5rem] shadow-sm border border-slate-100 text-center">
                <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest mb-1">平均完成率</p>
                <h4 className="text-3xl font-black text-emerald-600">92.4%</h4>
                <div className="mt-2 h-1 w-12 bg-emerald-100 rounded-full mx-auto overflow-hidden"><div className="h-full bg-emerald-500 w-[92%]"></div></div>
              </div>
              <div className="bg-white p-6 rounded-[2.5rem] shadow-sm border border-slate-100 text-center">
                <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest mb-1">今日批改数</p>
                <h4 className="text-3xl font-black text-indigo-600">142</h4>
                <p className="text-[9px] text-indigo-400 font-bold mt-1">+12% vs 昨天</p>
              </div>
            </div>

            <div className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-slate-100">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest flex items-center"><span className="w-1.5 h-3 bg-indigo-600 rounded-full mr-2"></span>班级作业实况</h3>
                <span className="text-[10px] text-slate-400 font-bold">{filterDate}</span>
              </div>
              <div className="space-y-5">
                {teacherClasses.map(cls => (
                  <div key={cls} className="group">
                    <div className="flex justify-between items-end mb-2">
                      <span className="text-xs font-black text-slate-700">{cls}</span>
                      <span className="text-[10px] font-black text-indigo-600">42/45 已交</span>
                    </div>
                    <div className="h-3 bg-slate-50 rounded-full overflow-hidden flex border border-slate-100">
                      <div className="h-full bg-emerald-500 w-[90%] shadow-[inset_0_1px_2px_rgba(0,0,0,0.1)]"></div>
                      <div className="h-full bg-amber-400 w-[5%]"></div>
                    </div>
                    <div className="flex justify-between mt-2 text-[9px] font-bold">
                      <div className="flex space-x-3">
                        <span className="text-emerald-500 flex items-center"><span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mr-1"></span>优: 32</span>
                        <span className="text-amber-500 flex items-center"><span className="w-1.5 h-1.5 rounded-full bg-amber-500 mr-1"></span>待更正: 10</span>
                      </div>
                      <span className="text-slate-400">平均耗时: 38m</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: PROFILE CENTER */}
        {activeTab === 'profile' && (
          <div className="animate-in fade-in duration-500 space-y-6">
            <div className="bg-white p-10 flex flex-col items-center border-b border-slate-50 shadow-sm text-center">
              <div className="relative mb-6">
                 <div className="w-28 h-28 rounded-[2.5rem] overflow-hidden bg-indigo-50 border-4 border-white shadow-2xl relative">
                   {teacherAvatar ? (
                     <img src={teacherAvatar} alt="avatar" className="w-full h-full object-cover" />
                   ) : (
                     <div className="w-full h-full flex items-center justify-center text-3xl font-black text-indigo-400">{teacherName.charAt(0)}</div>
                   )}
                 </div>
                 <button onClick={() => avatarInputRef.current?.click()} className="absolute -bottom-2 -right-2 bg-indigo-600 text-white p-2.5 rounded-2xl shadow-lg border-2 border-white active:scale-90 transition-all"><CameraIcon /></button>
              </div>
              <h2 className="text-2xl font-black text-slate-800">{teacherName}</h2>
              <p className="text-slate-400 text-xs font-bold mt-1">南京市力学小学</p>
              <div className="flex items-center space-x-2 mt-4 justify-center">
                <span className="text-[10px] font-black uppercase tracking-widest bg-indigo-50 text-indigo-600 px-3 py-1 rounded-lg border border-indigo-100">{currentSubject} 老师</span>
              </div>
            </div>

            <div className="px-6 space-y-6">
              <div className="bg-white rounded-[2.5rem] shadow-sm border border-slate-100 overflow-hidden">
                <div className="p-4 bg-slate-50 border-b border-slate-100 flex items-center space-x-3">
                   <UserCircleIcon />
                   <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">账户基本信息</span>
                </div>
                <div className="p-6 space-y-4">
                   <div className="flex justify-between items-center">
                     <span className="text-xs font-bold text-slate-400">当前角色</span>
                     <span className={`text-[10px] font-black px-3 py-1 rounded-lg uppercase tracking-widest border transition-colors duration-300 ${userRole === 'teacher' ? 'text-indigo-600 bg-indigo-50 border-indigo-100' : 'text-emerald-600 bg-emerald-50 border-emerald-100'}`}>
                       {userRole === 'teacher' ? '教师身份' : '家长身份'}
                     </span>
                   </div>
                   <div className="h-px bg-slate-50"></div>
                   <div className="flex justify-between items-center"><span className="text-xs font-bold text-slate-400">管理班级</span><div className="flex flex-wrap gap-1.5 justify-end max-w-[200px]">{teacherClasses.map(c => <span key={c} className="text-[10px] font-black text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-lg">{c}</span>)}</div></div>
                   <div className="h-px bg-slate-50"></div>
                   <div className="flex justify-between items-center"><span className="text-xs font-bold text-slate-400">绑定手机</span><span className="text-xs font-black text-slate-700">{maskPhoneNumber(phoneNumber)}</span></div>
                </div>
              </div>

              <div className="bg-white rounded-[2.5rem] shadow-sm border border-slate-100 overflow-hidden">
                <div className="flex items-center justify-between p-6">
                  <div className="flex items-center space-x-4">
                    <div className={`p-3 rounded-2xl transition-colors duration-300 ${userRole === 'teacher' ? 'bg-indigo-50 text-indigo-600' : 'bg-emerald-50 text-emerald-600'}`}>
                      <IdentificationIcon />
                    </div>
                    <div>
                      <p className="text-sm font-black text-slate-700">身份模式切换</p>
                      <p className="text-[10px] font-bold text-slate-400">{userRole === 'teacher' ? '当前：教师端功能' : '当前：家长端功能'}</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => setUserRole(prev => prev === 'teacher' ? 'parent' : 'teacher')}
                    className={`w-14 h-8 rounded-full p-1 transition-all duration-500 ease-in-out relative ${userRole === 'teacher' ? 'bg-indigo-600 shadow-[0_0_15px_-3px_rgba(79,70,229,0.4)]' : 'bg-emerald-500 shadow-[0_0_15px_-3px_rgba(16,185,129,0.4)]'}`}
                  >
                    <div className={`w-6 h-6 bg-white rounded-full shadow-md transform transition-transform duration-300 ease-out ${userRole === 'teacher' ? 'translate-x-0' : 'translate-x-6'}`}></div>
                  </button>
                </div>
              </div>

              <div className="space-y-3">
                <button onClick={() => setShowPhoneModal(true)} className="w-full flex items-center justify-between p-6 bg-white rounded-3xl shadow-sm border border-slate-100 hover:bg-slate-50 transition-colors">
                  <div className="flex items-center space-x-4"><div className="bg-emerald-50 text-emerald-600 p-3 rounded-2xl"><DevicePhoneIcon /></div><span className="text-sm font-black text-slate-700">更换绑定手机</span></div>
                  <ChevronRightIcon />
                </button>
                <button onClick={logout} className="w-full flex items-center justify-between p-6 bg-white rounded-3xl shadow-sm border border-slate-100 hover:bg-rose-50 group transition-colors">
                  <div className="flex items-center space-x-4"><div className="bg-rose-50 text-rose-500 p-3 rounded-2xl group-hover:bg-rose-500 group-hover:text-white transition-all"><LogoutIcon /></div><span className="text-sm font-black text-slate-700 group-hover:text-rose-600">退出登录</span></div>
                  <ChevronRightIcon />
                </button>
              </div>

              <div className="text-center pt-8">
                <p className="text-[10px] font-black text-slate-200 uppercase tracking-[0.3em]">智习书童 v6.2.1 Professional</p>
                <p className="text-[9px] text-slate-300 font-bold mt-1">© 2025 AI-Edu Smart Workspace</p>
              </div>
            </div>
          </div>
        )}
        <input ref={avatarInputRef} type="file" accept="image/*" className="hidden" onChange={handleAvatarChange} />
      </main>

      {/* MODALS */}
      {showPhoneModal && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-6 animate-in fade-in duration-300">
           <div className="absolute inset-0 bg-slate-900/80 backdrop-blur-md" onClick={() => setShowPhoneModal(false)}></div>
           <div className="relative w-full max-w-sm bg-white rounded-[2.5rem] p-8 shadow-2xl animate-in zoom-in duration-300">
              <button onClick={() => setShowPhoneModal(false)} className="absolute top-6 right-6 text-slate-300"><svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg></button>
              {phoneStep === 'input' && (
                <div className="space-y-6 animate-in fade-in text-center">
                  <div className="inline-flex p-4 bg-emerald-50 text-emerald-600 rounded-2xl mb-4"><DevicePhoneIcon /></div>
                  <h3 className="text-xl font-black text-slate-800">更换手机号</h3>
                  <div className="bg-slate-50 rounded-2xl px-6 py-5 border border-slate-100 text-left">
                    <label className="text-[9px] font-black text-slate-300 uppercase tracking-widest block mb-2">输入新手机号</label>
                    <input type="tel" maxLength={11} placeholder="11位手机号码" value={tempNewPhone} onChange={e => setTempNewPhone(e.target.value)} className="w-full bg-transparent text-slate-700 font-black tracking-wider text-lg focus:outline-none" />
                  </div>
                  <button onClick={requestPhoneOtp} className="w-full bg-indigo-600 text-white py-5 rounded-2xl font-black shadow-lg shadow-indigo-100 active:scale-90 transition-all text-sm uppercase tracking-widest">发送验证码</button>
                </div>
              )}
              {phoneStep === 'verify' && (
                <div className="space-y-6 animate-in fade-in text-center">
                  <div className="inline-flex p-4 bg-amber-50 text-amber-600 rounded-2xl mb-4"><MicIcon /></div>
                  <h3 className="text-xl font-black text-slate-800">核验新号码</h3>
                  <p className="text-[10px] text-slate-400 font-bold mb-2">验证码已发送至 {tempNewPhone}</p>
                  <input type="text" maxLength={6} value={otpCode} onChange={e => setOtpCode(e.target.value)} placeholder="验证码" className="w-full bg-slate-50 rounded-2xl px-5 py-4 border border-slate-100 text-center font-black tracking-[0.5em] text-slate-700 focus:outline-none text-xl" />
                  <div className="flex justify-between items-center px-1"><span className="text-[10px] text-slate-400 font-bold italic">未收到？</span><button disabled={countdown > 0} onClick={requestPhoneOtp} className={`text-[10px] font-black uppercase tracking-widest ${countdown > 0 ? 'text-slate-300' : 'text-indigo-600'}`}>{countdown > 0 ? `${countdown}s 后重发` : '重新获取'}</button></div>
                  <button onClick={submitNewPhone} className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-black shadow-lg shadow-indigo-100 active:scale-90 transition-all">提交并绑定</button>
                </div>
              )}
              {phoneStep === 'success' && (
                <div className="text-center py-8 space-y-4 animate-in zoom-in">
                  <div className="w-20 h-20 bg-emerald-500 text-white rounded-full mx-auto flex items-center justify-center shadow-xl shadow-emerald-100 mb-4 scale-125"><CheckCircleIcon /></div>
                  <h3 className="text-2xl font-black text-slate-800">手机号更换成功</h3>
                </div>
              )}
           </div>
        </div>
      )}

      {showImageSourceSelector && (
        <div className="fixed inset-0 z-[100] flex items-end justify-center animate-in fade-in duration-300">
           <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setShowImageSourceSelector(false)}></div>
           <div className="relative w-full bg-white rounded-t-[3rem] p-8 pb-12 shadow-2xl animate-in slide-in-from-bottom duration-500 ease-out">
              <div className="w-12 h-1.5 bg-slate-200 rounded-full mx-auto mb-8"></div>
              <h4 className="text-center text-slate-400 text-xs font-black uppercase tracking-[0.2em] mb-8">选择照片来源</h4>
              <div className="space-y-4">
                 <button onClick={() => cameraInputRef.current?.click()} className="w-full flex items-center justify-between p-6 bg-indigo-50/50 rounded-3xl group">
                    <div className="flex items-center space-x-4"><div className="bg-indigo-600 text-white p-3 rounded-2xl"><CameraIcon /></div><div><p className="text-slate-800 font-black">拍照录入</p><p className="text-slate-400 text-[10px] font-bold">直接拍摄书本或练习册</p></div></div><ChevronRightIcon />
                 </button>
                 <button onClick={() => galleryInputRef.current?.click()} className="w-full flex items-center justify-between p-6 bg-slate-50/50 rounded-3xl group">
                    <div className="flex items-center space-x-4"><div className="bg-white text-slate-400 p-3 rounded-2xl border border-slate-100"><PhotoIcon /></div><div><p className="text-slate-800 font-black">相册选择</p><p className="text-slate-400 text-[10px] font-bold">从手机相册中选取照片</p></div></div><ChevronRightIcon />
                 </button>
              </div>
              <button onClick={() => setShowImageSourceSelector(false)} className="w-full mt-6 py-4 text-slate-400 font-black text-sm">取消</button>
           </div>
        </div>
      )}

      {/* Processing Loader */}
      {isProcessing && (
        <div className="absolute inset-0 z-[200] bg-slate-900 flex flex-col items-center justify-center p-16 text-center text-white overflow-hidden">
          <div className="mb-10 scale-125"><HeartbeatAnimation /></div>
          <h2 className="text-4xl font-black mb-6 tracking-tighter">正在分析作业内容</h2>
          <p className="text-slate-400 text-sm font-bold leading-relaxed max-w-xs">{processingMsg}</p>
          <div className="mt-16 w-full max-w-xs relative h-1 bg-white/5 rounded-full overflow-hidden"><div className="absolute inset-0 bg-indigo-500 w-1/3 animate-shimmer-progress"></div></div>
        </div>
      )}

      {/* Floating Action Button for Home View */}
      {activeTab === 'publish' && view === 'history' && !isProcessing && filterDate === todayStr && (
        <button onClick={() => setView('capture')} className="fixed bottom-28 left-1/2 -translate-x-1/2 bg-indigo-700 text-white px-12 py-5 rounded-full shadow-2xl shadow-indigo-500/40 flex items-center space-x-3 active:scale-90 transition-all z-40 group">
          <PlusIcon /><span className="font-black text-sm tracking-widest uppercase">{todayExistsForSelectedClass ? '重新发布' : '发布作业'}</span>
        </button>
      )}

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white/90 backdrop-blur-xl border-t border-slate-100 px-8 py-4 pb-safe flex justify-between items-center z-[70] shadow-[0_-8px_20px_rgba(0,0,0,0.03)]">
        <button onClick={() => { setActiveTab('publish'); setView('history'); }} className={`flex flex-col items-center space-y-1 transition-all ${activeTab === 'publish' ? 'text-indigo-600 scale-110' : 'text-slate-300 hover:text-slate-400'}`}>
           <HomeIcon />
           <span className="text-[9px] font-black uppercase tracking-tighter">发布作业</span>
        </button>
        <button onClick={() => setActiveTab('analysis')} className={`flex flex-col items-center space-y-1 transition-all ${activeTab === 'analysis' ? 'text-indigo-600 scale-110' : 'text-slate-300 hover:text-slate-400'}`}>
           <ChartBarIcon />
           <span className="text-[9px] font-black uppercase tracking-tighter">作业学情</span>
        </button>
        <button onClick={() => setActiveTab('profile')} className={`flex flex-col items-center space-y-1 transition-all ${activeTab === 'profile' ? 'text-indigo-600 scale-110' : 'text-slate-300 hover:text-slate-400'}`}>
           <div className="w-6 h-6 rounded-full overflow-hidden border-2 border-current shadow-inner flex items-center justify-center">
             {teacherAvatar ? <img src={teacherAvatar} className="w-full h-full object-cover" /> : <span className="text-[8px] font-bold">{teacherName.charAt(0)}</span>}
           </div>
           <span className="text-[9px] font-black uppercase tracking-tighter">个人中心</span>
        </button>
      </nav>

      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        .ecg-path { stroke-dasharray: 600; stroke-dashoffset: 600; animation: ecg-draw 1.5s ease-in-out infinite; }
        @keyframes ecg-draw { 0% { stroke-dashoffset: 600; opacity: 0; } 20% { opacity: 1; } 80% { opacity: 1; } 100% { stroke-dashoffset: 0; opacity: 0; } }
        @keyframes shimmer-progress { 0% { transform: translateX(-100%); } 100% { transform: translateX(300%); } }
        .animate-shimmer-progress { animation: shimmer-progress 2s cubic-bezier(0.16, 1, 0.3, 1) infinite; }
        .animate-in { animation: animate-in 0.6s cubic-bezier(0.16, 1, 0.3, 1) both; }
        .animate-in-slide { animation: slide-down 0.4s cubic-bezier(0.16, 1, 0.3, 1) both; }
        .animate-in-fade { animation: fade-in 0.3s ease-out both; }
        @keyframes animate-in { from { transform: translateY(30px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
        @keyframes fade-in { from { opacity: 0; transform: scale(0.95); } to { opacity: 1; transform: scale(1); } }
        @keyframes slide-down { from { transform: translateY(-20px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
        @keyframes slide-in-bottom { from { transform: translateY(100%); } to { transform: translateY(0); } }
        .slide-in-from-bottom { animation: slide-in-bottom 0.5s cubic-bezier(0.16, 1, 0.3, 1); }
        .pb-safe { padding-bottom: calc(1rem + env(safe-area-inset-bottom)); }
      `}</style>
    </div>
  );
}
