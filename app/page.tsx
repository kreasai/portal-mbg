'use client';

import { useState, useEffect } from 'react';
import { ArrowDownUp, Coins, Wallet, Briefcase, ShoppingCart, Calculator, Utensils, Train, Landmark, Bike, Soup, Smartphone, GraduationCap, Car, Plane, Gamepad2, PieChart, ChevronLeft, Layers, Info, Plus, Trash2 } from 'lucide-react';

const MBG_RATE = 355_000_000_000_000; // 355 Triliun

const formatNumberInput = (value: string) => {
  let raw = value.replace(/[^\d,]/g, '');
  const parts = raw.split(',');
  if (parts.length > 2) {
    raw = parts[0] + ',' + parts.slice(1).join('');
  }
  if (!raw) return '';
  if (raw.includes(',')) {
    const [integer, decimal] = raw.split(',');
    const formattedInt = integer ? new Intl.NumberFormat('id-ID').format(Number(integer)) : '0';
    return `${formattedInt},${decimal}`;
  }
  return new Intl.NumberFormat('id-ID').format(Number(raw));
};

const parseFormattedNumber = (value: string) => {
  return Number(value.replace(/\./g, '').replace(',', '.')) || 0;
};

export default function Home() {
  const [activeTab, setActiveTab] = useState<'home' | 'converter' | 'salary' | 'shop' | 'meal' | 'leak' | 'stack'>('home');
  const [showDisclaimer, setShowDisclaimer] = useState(false);

  const menuItems = [
    { id: 'converter', title: 'Konverter MBG', desc: 'Hitung konversi Rupiah ke MBG', icon: <Calculator size={32} /> },
    { id: 'salary', title: 'Realita Gaji', desc: 'Kapan gajimu nyentuh 1 MBG?', icon: <Briefcase size={32} /> },
    { id: 'shop', title: 'Katalog 355T', desc: 'Uang segini bisa beli apa aja?', icon: <ShoppingCart size={32} /> },
    { id: 'meal', title: 'Simulasi Porsi', desc: 'Realita menu makan anak bangsa', icon: <Soup size={32} /> },
    { id: 'leak', title: 'Simulasi Potongan', desc: 'Kalkulator "bocor halus" anggaran', icon: <PieChart size={32} /> },
    { id: 'stack', title: 'Fisika 355T', desc: 'Kalau ditumpuk tingginya seberapa?', icon: <Layers size={32} /> },
  ] as const;

  return (
    <div className="min-h-screen bg-[#F2F8FA] flex flex-col items-center p-4 sm:p-8 font-sans text-[#0B2146] selection:bg-[#C0DFE8]">
      
      {/* Disclaimer Icon */}
      <div className="fixed top-4 right-4 z-50">
        <button 
          onClick={() => setShowDisclaimer(true)} 
          className="bg-white/80 backdrop-blur p-2 rounded-full shadow-md text-[#0B2146] hover:bg-white transition-all border border-[#C0DFE8] hover:scale-110 active:scale-95"
          title="Disclaimer"
        >
          <Info size={24} />
        </button>
      </div>

      {/* Disclaimer Modal */}
      {showDisclaimer && (
        <div className="fixed inset-0 bg-[#0B2146]/40 backdrop-blur-sm z-[60] flex items-center justify-center p-4 animate-in fade-in duration-200" onClick={() => setShowDisclaimer(false)}>
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-sm w-full shadow-2xl border border-[#C0DFE8] text-center animate-in zoom-in-95 duration-200" onClick={e => e.stopPropagation()}>
            <div className="bg-[#F2F8FA] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-[#C69C38]">
              <Info size={32} />
            </div>
            <h3 className="text-xl font-black text-[#0B2146] mb-2">Disclaimer</h3>
            <p className="text-[#0B2146]/70 text-sm leading-relaxed mb-6 font-medium">
              Aplikasi ini dibuat murni untuk hiburan dan sarkasme semata. Tidak ada niat untuk menyudutkan, menyinggung, atau menyerang pihak, instansi, maupun program manapun.
            </p>
            <button 
              onClick={() => setShowDisclaimer(false)} 
              className="bg-[#0B2146] text-white font-bold py-3 px-6 rounded-xl w-full hover:bg-[#0B2146]/90 transition-colors shadow-md"
            >
              Paham, Lanjutkan!
            </button>
          </div>
        </div>
      )}

      {activeTab === 'home' ? (
        <main className="w-full max-w-4xl relative z-10 flex flex-col items-center justify-center min-h-[85vh] animate-in fade-in zoom-in-95 duration-500">
          {/* Header */}
          <div className="text-center mb-12 relative">
            <div className="inline-block bg-[#0B2146] text-[#C69C38] px-4 py-1.5 rounded-full text-sm font-bold mb-6 shadow-md border border-[#C69C38]/30">
              Ajang Sarkas Nasional
            </div>
            <h1 className="text-5xl sm:text-7xl font-black text-[#0B2146] tracking-tighter mb-4 drop-shadow-sm">
              PORTAL MBG
            </h1>
            <p className="text-[#0B2146]/70 font-medium text-lg sm:text-xl max-w-xl mx-auto leading-relaxed">
              Makan Bergizi Gratis? Mari kita hitung realitanya dengan angka yang bikin pusing 🍽️
            </p>
          </div>

          {/* Game-like Menu Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 w-full max-w-3xl">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id as any)}
                className="group bg-white border-2 border-[#C0DFE8] hover:border-[#C69C38] rounded-3xl p-6 text-left transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(198,156,56,0.4)] flex flex-col gap-4"
              >
                <div className="bg-[#F2F8FA] w-16 h-16 rounded-2xl flex items-center justify-center text-[#0B2146] group-hover:bg-[#0B2146] group-hover:text-[#C69C38] transition-colors shadow-inner">
                  {item.icon}
                </div>
                <div>
                  <h3 className="font-extrabold text-xl text-[#0B2146] mb-1">{item.title}</h3>
                  <p className="text-sm text-[#0B2146]/60 font-medium leading-snug">{item.desc}</p>
                </div>
              </button>
            ))}
          </div>
        </main>
      ) : (
        <main className="w-full max-w-2xl relative z-10 animate-in slide-in-from-right-8 fade-in duration-500 mt-2 sm:mt-10">
          {/* Back Button */}
          <button 
            onClick={() => setActiveTab('home')}
            className="mb-6 flex items-center gap-2 text-[#0B2146]/70 hover:text-[#0B2146] font-bold transition-colors bg-white/50 hover:bg-white px-5 py-2.5 rounded-full border border-[#C0DFE8]/80 w-fit shadow-sm hover:shadow-md"
          >
            <ChevronLeft size={20} />
            Kembali ke Menu Utama
          </button>

          {/* Main Card */}
          <div className="bg-white rounded-3xl shadow-[0_20px_50px_-10px_rgba(11,33,70,0.1)] border border-[#C0DFE8]/60 p-6 sm:p-8 relative min-h-[400px]">
            {activeTab === 'converter' && <ConverterTab />}
            {activeTab === 'salary' && <SalaryTab />}
            {activeTab === 'shop' && <ShopTab />}
            {activeTab === 'meal' && <MealTab />}
            {activeTab === 'leak' && <LeakTab />}
            {activeTab === 'stack' && <StackTab />}
          </div>
        </main>
      )}

      <footer className="mt-auto pt-12 pb-4 text-center text-xs font-bold text-[#0B2146]/40 tracking-widest drop-shadow-sm">
        POWERED BY KREASAI.COM
      </footer>
    </div>
  );
}

// --- TAB 1: KONVERTER STANDAR ---
function ConverterTab() {
  const [amount, setAmount] = useState<string>('355.000.000.000.000');
  const [isIdrToMbg, setIsIdrToMbg] = useState<boolean>(true);
  const [result, setResult] = useState<string>('');

  useEffect(() => {
    const numAmount = parseFormattedNumber(amount);
    if (!amount || isNaN(numAmount)) {
      setResult('0');
      return;
    }
    if (isIdrToMbg) {
      setResult(formatCurrency(numAmount / MBG_RATE, 'MBG'));
    } else {
      setResult(formatCurrency(numAmount * MBG_RATE, 'IDR'));
    }
  }, [amount, isIdrToMbg]);

  const formatCurrency = (value: number, currency: 'IDR' | 'MBG') => {
    if (currency === 'IDR') {
      return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0, maximumFractionDigits: 2 }).format(value);
    } else {
      return new Intl.NumberFormat('id-ID', { minimumFractionDigits: 0, maximumFractionDigits: 20 }).format(value);
    }
  };

  return (
    <div className="animate-in fade-in duration-500">
      <div className="flex justify-center mb-8">
        <div className="bg-[#C0DFE8]/30 text-[#0B2146] px-5 py-2.5 rounded-full text-sm font-extrabold flex items-center gap-2 shadow-sm border border-[#C0DFE8]/50">
          <Coins size={18} className="text-[#C69C38]" />
          1 MBG = Rp 355.000.000.000.000
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-bold text-[#0B2146] flex items-center gap-2">
          <Wallet size={16} className="text-[#C69C38]" />
          Nominal ({isIdrToMbg ? 'Rupiah' : 'MBG'})
        </label>
        <div className="relative shadow-sm rounded-2xl group">
          <input
            type="text"
            inputMode="decimal"
            value={amount}
            onChange={(e) => setAmount(formatNumberInput(e.target.value))}
            className="w-full bg-[#F8FBFB] border-2 border-[#C0DFE8] focus:border-[#0B2146] focus:ring-4 focus:ring-[#0B2146]/10 rounded-2xl py-4 px-5 text-2xl font-bold text-[#0B2146] outline-none transition-all"
            placeholder="0"
          />
          <div className="absolute right-5 top-1/2 -translate-y-1/2 text-[#0B2146] font-bold bg-[#C0DFE8]/50 px-3 py-1.5 rounded-lg text-sm shadow-sm">
            {isIdrToMbg ? 'IDR' : 'MBG'}
          </div>
        </div>
      </div>

      <div className="flex justify-center -my-5 relative z-10">
        <button
          onClick={() => { setIsIdrToMbg(!isIdrToMbg); setAmount(''); setResult('0'); }}
          className="bg-[#0B2146] border-4 border-white shadow-xl text-[#C69C38] p-3.5 rounded-full hover:bg-[#0B2146]/90 transition-all hover:scale-110 active:scale-95"
          title="Tukar Posisi"
        >
          <ArrowDownUp size={22} strokeWidth={2.5} />
        </button>
      </div>

      <div className="space-y-2 mt-4">
        <label className="text-sm font-bold text-[#0B2146] flex items-center gap-2">
          <Coins size={16} className="text-[#8DC63F]" />
          Hasilnya ({isIdrToMbg ? 'MBG' : 'Rupiah'})
        </label>
        <div className="w-full bg-[#F2F8FA] border-2 border-[#C0DFE8] rounded-2xl py-4 px-5 text-2xl font-bold text-[#0B2146] flex justify-between items-center shadow-inner min-h-[4.5rem]">
          <span className="break-all mr-4 leading-tight">{result || '0'}</span>
          <div className="text-[#0B2146] font-bold bg-[#C0DFE8]/50 px-3 py-1.5 rounded-lg text-sm shrink-0 shadow-sm">
            {isIdrToMbg ? 'MBG' : 'IDR'}
          </div>
        </div>
      </div>
    </div>
  );
}

// --- TAB 2: REALITA GAJI ---
function SalaryTab() {
  const [salary, setSalary] = useState<string>('5.000.000');
  const numSalary = parseFormattedNumber(salary);
  const yearly = numSalary * 12;
  const years = yearly > 0 ? MBG_RATE / yearly : 0;
  const reincarnations = years / 70;

  return (
    <div className="animate-in fade-in duration-500 space-y-6">
      <div className="text-center">
        <h2 className="text-xl font-extrabold text-[#0B2146] mb-2">Kapan Bisa Kumpul 1 MBG?</h2>
        <p className="text-sm text-[#0B2146]/70">Masukkan gajimu dan lihat berapa lama kamu harus kerja rodi.</p>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-bold text-[#0B2146] flex items-center gap-2">
          <Briefcase size={16} className="text-[#C69C38]" />
          Gaji per Bulan (Rupiah)
        </label>
        <div className="relative shadow-sm rounded-2xl group">
          <div className="absolute left-5 top-1/2 -translate-y-1/2 text-[#0B2146]/50 font-bold">Rp</div>
          <input
            type="text"
            inputMode="numeric"
            value={salary}
            onChange={(e) => setSalary(formatNumberInput(e.target.value))}
            className="w-full bg-[#F8FBFB] border-2 border-[#C0DFE8] focus:border-[#0B2146] focus:ring-4 focus:ring-[#0B2146]/10 rounded-2xl py-4 pl-12 px-5 text-2xl font-bold text-[#0B2146] outline-none transition-all"
            placeholder="0"
          />
        </div>
      </div>

      {yearly > 0 && (
        <div className="bg-[#F2F8FA] border-2 border-[#C0DFE8] rounded-2xl p-5 text-[#0B2146] space-y-4 shadow-inner">
          <p className="text-sm font-medium leading-relaxed">
            Untuk mengumpulkan <strong>1 MBG (Rp 355 Triliun)</strong>, dengan asumsi kamu menabung 100% gajimu tanpa makan, tanpa minum, dan tanpa bayar pinjol:
          </p>
          <div className="bg-white border border-[#C0DFE8] rounded-xl p-4 text-center">
            <div className="text-sm text-[#0B2146]/70 font-bold mb-1">Kamu butuh waktu:</div>
            <div className="text-3xl font-black text-[#0B2146]">
              {new Intl.NumberFormat('id-ID', { maximumFractionDigits: 0 }).format(years)} Tahun
            </div>
          </div>
          <div className="bg-[#0B2146] text-white p-4 rounded-xl shadow-md text-sm flex gap-3 items-start">
            <span className="text-2xl">💀</span>
            <div>
              Itu setara dengan <strong>{new Intl.NumberFormat('id-ID', { maximumFractionDigits: 1 }).format(reincarnations)} kali reinkarnasi</strong> (asumsi umur rata-rata 70 tahun).
              <div className="mt-2 text-[#C69C38] text-xs italic font-bold">
                Saran: Mending daftar jadi vendor kateringnya aja.
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// --- TAB 3: KATALOG 355T ---
function ShopTab() {
  const items = [
    { name: 'Nasi Padang (Rp 25rb)', price: 25000, unit: 'Porsi', icon: <Utensils className="text-[#C69C38]" size={24} />, desc: 'Bisa traktir seluruh rakyat Indonesia makan siang 50 kali berturut-turut.' },
    { name: 'Honda Beat (Rp 18 Jt)', price: 18000000, unit: 'Unit', icon: <Bike className="text-[#C69C38]" size={24} />, desc: 'Cukup buat bikin macet total dari Sabang sampai Merauke.' },
    { name: 'iPhone 15 Pro Max', price: 25000000, unit: 'Unit', icon: <Smartphone className="text-[#C69C38]" size={24} />, desc: 'Bisa bagi-bagi iPhone gratis ke seluruh warga Jakarta dan Jawa Barat.' },
    { name: 'Rubicon (Rp 2 Miliar)', price: 2000000000, unit: 'Unit', icon: <Car className="text-[#C69C38]" size={24} />, desc: 'Bisa beli ratusan ribu Rubicon buat parkir menuhin SCBD.' },
    { name: 'Sewa Private Jet ke AS', price: 5000000000, unit: 'Penerbangan', icon: <Plane className="text-[#C69C38]" size={24} />, desc: 'Bisa bolak-balik Jakarta-LA tiap hari sampai kiamat.' },
    { name: 'Depo Slot 50k', price: 50000, unit: 'Kali Depo', icon: <Gamepad2 className="text-[#C69C38]" size={24} />, desc: 'Pasti maxwin bang, rungkad ditanggung negara.' },
    { name: 'Gaji Guru Honorer', price: 12000000, unit: 'Guru (Gaji 1 Tahun)', icon: <GraduationCap className="text-[#C69C38]" size={24} />, desc: 'Bisa bayar gaji 1 juta/bulan untuk jutaan guru honorer.' },
    { name: 'Kereta Cepat Whoosh', price: 110000000000000, unit: 'Proyek', icon: <Train className="text-[#C69C38]" size={24} />, desc: 'Bisa bikin 3 jalur Whoosh baru. Lumayan buat balapan.' },
    { name: 'Bayar Utang Negara', price: 8000000000000000, unit: '% Lunas', isPercent: true, icon: <Landmark className="text-[#C69C38]" size={24} />, desc: 'Cuma nutup secuil total utang negara. Semangat ngutang lagi!' },
  ];

  return (
    <div className="animate-in fade-in duration-500 space-y-6">
      <div className="text-center">
        <h2 className="text-xl font-extrabold text-[#0B2146] mb-2">Katalog Belanja 1 MBG (Rp 355 Triliun)</h2>
        <p className="text-sm text-[#0B2146]/70">Uang Rp 355 Triliun itu sebanyak apa sih? Kalau dibelanjain dapetnya segini:</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-h-[500px] overflow-y-auto pr-2 pb-4 [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-[#C0DFE8] [&::-webkit-scrollbar-thumb]:rounded-full">
        {items.map((item, i) => {
          const qty = MBG_RATE / item.price;
          const displayQty = item.isPercent 
            ? new Intl.NumberFormat('id-ID', { maximumFractionDigits: 2 }).format(qty * 100)
            : new Intl.NumberFormat('id-ID', { maximumFractionDigits: 1 }).format(qty);

          return (
            <div key={i} className="bg-white border-2 border-[#C0DFE8]/60 hover:border-[#C69C38] transition-colors rounded-2xl p-4 flex flex-col gap-3 shadow-sm hover:shadow-md">
              <div className="flex items-center gap-3 font-bold text-[#0B2146] border-b border-[#F2F8FA] pb-3">
                <div className="bg-[#F2F8FA] p-2 rounded-lg shrink-0">
                  {item.icon}
                </div>
                <span className="text-sm leading-tight">{item.name}</span>
              </div>
              <div>
                <div className="text-2xl font-black text-[#8DC63F] leading-none mb-1">
                  {displayQty}
                </div>
                <div className="text-[10px] font-bold text-[#0B2146]/50 uppercase tracking-wider">{item.unit}</div>
              </div>
              <p className="text-xs text-[#0B2146]/70 leading-relaxed mt-auto bg-[#F2F8FA] p-2 rounded-lg italic">
                "{item.desc}"
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// --- TAB 4: SIMULASI PORSI ---
function MealTab() {
  const [kids, setKids] = useState<string>('82.000.000');
  const [days, setDays] = useState<string>('365');

  const numKids = parseFormattedNumber(kids);
  const numDays = parseFormattedNumber(days);
  
  const budgetPerMeal = (numKids > 0 && numDays > 0) ? MBG_RATE / (numKids * numDays) : 0;

  let menu = '';
  let emoji = '';
  if (budgetPerMeal > 50000) {
    menu = 'Steak Wagyu A5 + Truffle Soup';
    emoji = '🥩';
  } else if (budgetPerMeal > 25000) {
    menu = 'Nasi Padang Lauk Rendang + Ayam Bakar';
    emoji = '🍗';
  } else if (budgetPerMeal >= 15000) {
    menu = 'Nasi + Telur Dadar + Sayur Sop + Susu Kotak';
    emoji = '🍱';
  } else if (budgetPerMeal >= 10000) {
    menu = 'Nasi + Tempe Orek + Kuah Sayur';
    emoji = '🍛';
  } else if (budgetPerMeal >= 5000) {
    menu = 'Nasi Putih + Kuah Royco + Kerupuk';
    emoji = '🍚';
  } else if (budgetPerMeal > 0) {
    menu = 'Permen Karet + Air Putih (Biar kenyang nahan lapar)';
    emoji = '🍬';
  } else {
    menu = 'Puasa Sunnah';
    emoji = '🤐';
  }

  return (
    <div className="animate-in fade-in duration-500 space-y-6">
      <div className="text-center">
        <h2 className="text-xl font-extrabold text-[#0B2146] mb-2">Simulasi Porsi Makan</h2>
        <p className="text-sm text-[#0B2146]/70">Kalau Rp 355 Triliun dibagi rata, anak-anak makan apa?</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="text-sm font-bold text-[#0B2146]">Jumlah Penerima</label>
          <input
            type="text"
            inputMode="numeric"
            value={kids}
            onChange={(e) => setKids(formatNumberInput(e.target.value))}
            className="w-full bg-[#F8FBFB] border-2 border-[#C0DFE8] focus:border-[#0B2146] focus:ring-4 focus:ring-[#0B2146]/10 rounded-2xl py-3 px-4 font-bold text-[#0B2146] outline-none transition-all"
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-bold text-[#0B2146]">Jumlah Hari</label>
          <input
            type="text"
            inputMode="numeric"
            value={days}
            onChange={(e) => setDays(formatNumberInput(e.target.value))}
            className="w-full bg-[#F8FBFB] border-2 border-[#C0DFE8] focus:border-[#0B2146] focus:ring-4 focus:ring-[#0B2146]/10 rounded-2xl py-3 px-4 font-bold text-[#0B2146] outline-none transition-all"
          />
        </div>
      </div>

      {budgetPerMeal > 0 && (
        <div className="bg-[#F2F8FA] border-2 border-[#C0DFE8] rounded-2xl p-5 text-[#0B2146] space-y-4 shadow-inner mt-4">
          <div className="text-center">
            <div className="text-sm text-[#0B2146]/70 font-bold mb-1">Budget per Porsi:</div>
            <div className="text-4xl font-black text-[#8DC63F]">
              {new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(budgetPerMeal)}
            </div>
          </div>
          
          <div className="bg-white border border-[#C0DFE8] rounded-xl p-4 text-center">
            <div className="text-sm text-[#0B2146]/70 font-bold mb-2">Realita Menu yang Didapat:</div>
            <div className="text-5xl mb-3">{emoji}</div>
            <div className="text-lg font-bold text-[#0B2146]">{menu}</div>
          </div>
        </div>
      )}
    </div>
  );
}

// --- TAB 5: SIMULASI POTONGAN (LEAKAGE) ---
function LeakTab() {
  const [kids, setKids] = useState<string>('82.000.000');
  const [deductions, setDeductions] = useState<{id: string, name: string, percentage: number}[]>([
    { id: '1', name: 'Biaya Rapat & Studi Banding', percentage: 10 },
    { id: '2', name: 'Keuntungan Vendor / Katering', percentage: 15 },
  ]);
  const [newName, setNewName] = useState('');

  const numKids = parseFormattedNumber(kids);
  const totalPotongan = deductions.reduce((sum, d) => sum + d.percentage, 0);
  const sisaPersen = Math.max(0, 100 - totalPotongan);
  
  const sisaDana = (MBG_RATE * sisaPersen) / 100;
  const budgetPerPorsi = (numKids > 0) ? sisaDana / (numKids * 365) : 0; // Asumsi 365 hari

  const updateDeduction = (id: string, val: number) => {
    setDeductions(deductions.map(d => d.id === id ? { ...d, percentage: val } : d));
  };

  const removeDeduction = (id: string) => {
    setDeductions(deductions.filter(d => d.id !== id));
  };

  const addDeduction = () => {
    if (newName.trim()) {
      setDeductions([...deductions, { id: Date.now().toString(), name: newName.trim(), percentage: 0 }]);
      setNewName('');
    }
  };

  return (
    <div className="animate-in fade-in duration-500 space-y-6">
      <div className="text-center">
        <h2 className="text-xl font-extrabold text-[#0B2146] mb-2">Simulasi "Bocor Halus"</h2>
        <p className="text-sm text-[#0B2146]/70">Dari 355 Triliun, berapa persen yang beneran sampai ke piring anak?</p>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-bold text-[#0B2146]">Jumlah Penerima (Anak)</label>
        <input
          type="text"
          inputMode="numeric"
          value={kids}
          onChange={(e) => setKids(formatNumberInput(e.target.value))}
          className="w-full bg-[#F8FBFB] border-2 border-[#C0DFE8] focus:border-[#0B2146] focus:ring-4 focus:ring-[#0B2146]/10 rounded-2xl py-3 px-4 font-bold text-[#0B2146] outline-none transition-all"
        />
      </div>

      <div className="space-y-5 bg-[#F2F8FA] p-5 rounded-2xl border border-[#C0DFE8]">
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-bold text-[#0B2146] text-sm">Daftar Potongan Anggaran</h3>
          <span className="text-xs font-bold bg-[#0B2146] text-white px-2 py-1 rounded-md">Total: {totalPotongan}%</span>
        </div>

        {deductions.map((d) => (
          <div key={d.id} className="space-y-2 bg-white p-3 rounded-xl border border-[#C0DFE8]/60 shadow-sm">
            <div className="flex justify-between items-center text-sm font-bold text-[#0B2146]">
              <span className="truncate pr-2">{d.name}</span>
              <div className="flex items-center gap-3 shrink-0">
                <span className="text-[#C69C38] w-8 text-right">{d.percentage}%</span>
                <button onClick={() => removeDeduction(d.id)} className="text-red-400 hover:text-red-600 transition-colors" title="Hapus">
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
            <input 
              type="range" min="0" max="100" value={d.percentage} onChange={(e) => updateDeduction(d.id, Number(e.target.value))}
              className="w-full accent-[#0B2146]"
            />
          </div>
        ))}

        <div className="flex gap-2 pt-2">
          <input 
            type="text" 
            value={newName} 
            onChange={(e) => setNewName(e.target.value)}
            placeholder="Nama potongan baru..."
            className="flex-1 bg-white border border-[#C0DFE8] rounded-xl px-3 py-2 text-sm font-medium text-[#0B2146] outline-none focus:border-[#0B2146]"
            onKeyDown={(e) => e.key === 'Enter' && addDeduction()}
          />
          <button 
            onClick={addDeduction}
            disabled={!newName.trim()}
            className="bg-[#0B2146] text-white p-2 rounded-xl disabled:opacity-50 hover:bg-[#0B2146]/90 transition-colors"
          >
            <Plus size={20} />
          </button>
        </div>
      </div>

      <div className="bg-white border-2 border-[#C0DFE8] rounded-2xl p-5 text-center shadow-sm">
        <div className="text-sm text-[#0B2146]/70 font-bold mb-1">Dana yang Tersisa untuk Makanan:</div>
        <div className={`text-3xl font-black ${sisaPersen > 50 ? 'text-[#8DC63F]' : sisaPersen > 20 ? 'text-[#C69C38]' : 'text-red-500'}`}>
          {sisaPersen}% (Rp {new Intl.NumberFormat('id-ID', { maximumFractionDigits: 0 }).format(sisaDana / 1000000000000)} Triliun)
        </div>
        
        <div className="mt-4 pt-4 border-t border-[#F2F8FA]">
          <div className="text-xs text-[#0B2146]/70 mb-1">Asumsi {kids || '0'} Anak x 365 Hari, budget per porsi jadi:</div>
          <div className="text-2xl font-bold text-[#0B2146]">
            {new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(budgetPerPorsi)} / porsi
          </div>
          {budgetPerPorsi < 5000 && (
            <div className="text-xs text-red-500 font-bold mt-2 animate-pulse">
              ⚠️ Warning: Cuma cukup buat beli cilok seplastik.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// --- TAB 6: FISIKA 355T ---
function StackTab() {
  const [bill, setBill] = useState<number>(100000);

  const billsCount = MBG_RATE / bill;
  
  let heightStr = '';
  let weightStr = '';
  let factStr = '';
  let emoji = '';

  if (bill === 100000) {
    // 100k bill: 0.1mm thick, 1 gram
    const heightKm = (billsCount * 0.1) / 1000000;
    const weightTon = (billsCount * 1) / 1000000;
    heightStr = `${new Intl.NumberFormat('id-ID').format(heightKm)} km`;
    weightStr = `${new Intl.NumberFormat('id-ID').format(weightTon)} Ton`;
    factStr = 'Tingginya nembus luar angkasa (Batas Karman cuma 100 km, Stasiun Luar Angkasa ISS di 400 km).';
    emoji = '🚀';
  } else if (bill === 50000) {
    const heightKm = (billsCount * 0.1) / 1000000;
    const weightTon = (billsCount * 1) / 1000000;
    heightStr = `${new Intl.NumberFormat('id-ID').format(heightKm)} km`;
    weightStr = `${new Intl.NumberFormat('id-ID').format(weightTon)} Ton`;
    factStr = 'Bisa nabrak satelit Starlink di orbit bumi rendah.';
    emoji = '🛰️';
  } else if (bill === 2000) {
    const heightKm = (billsCount * 0.1) / 1000000;
    const weightTon = (billsCount * 1) / 1000000;
    heightStr = `${new Intl.NumberFormat('id-ID').format(heightKm)} km`;
    weightStr = `${new Intl.NumberFormat('id-ID').format(weightTon)} Ton`;
    factStr = 'Tingginya 17.750 km! Satelit GPS aja tingginya 20.000 km. Tukang parkir auto kaya raya.';
    emoji = '🅿️';
  } else if (bill === 1000) {
    // 1000 coin: 2mm thick, 4.5 gram
    const heightKm = (billsCount * 2) / 1000000;
    const weightTon = (billsCount * 4.5) / 1000000;
    heightStr = `${new Intl.NumberFormat('id-ID').format(heightKm)} km`;
    weightStr = `${new Intl.NumberFormat('id-ID').format(weightTon)} Ton`;
    factStr = 'Jarak Bumi ke Bulan itu 384.400 km. Tumpukan koin ini bisa buat jembatan bolak-balik Bumi-Bulan! 🌕';
    emoji = '🪙';
  }

  return (
    <div className="animate-in fade-in duration-500 space-y-6">
      <div className="text-center">
        <h2 className="text-xl font-extrabold text-[#0B2146] mb-2">Fisika 355 Triliun</h2>
        <p className="text-sm text-[#0B2146]/70">Kalau uang 355 Triliun dibentuk fisik dan ditumpuk, setinggi apa?</p>
      </div>

      <div className="flex flex-wrap gap-2 justify-center">
        {[100000, 50000, 2000, 1000].map(b => (
          <button
            key={b}
            onClick={() => setBill(b)}
            className={`px-4 py-2 rounded-xl font-bold text-sm transition-all ${bill === b ? 'bg-[#0B2146] text-[#C69C38] shadow-md' : 'bg-[#F2F8FA] text-[#0B2146]/70 hover:bg-[#C0DFE8]/50'}`}
          >
            {b === 1000 ? 'Koin Rp 1.000' : `Pecahan ${b/1000}k`}
          </button>
        ))}
      </div>

      <div className="bg-[#F2F8FA] border-2 border-[#C0DFE8] rounded-2xl p-5 text-[#0B2146] space-y-4 shadow-inner">
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white border border-[#C0DFE8] rounded-xl p-4 text-center">
            <div className="text-xs text-[#0B2146]/70 font-bold mb-1">Tinggi Tumpukan</div>
            <div className="text-2xl font-black text-[#8DC63F]">{heightStr}</div>
          </div>
          <div className="bg-white border border-[#C0DFE8] rounded-xl p-4 text-center">
            <div className="text-xs text-[#0B2146]/70 font-bold mb-1">Berat Total</div>
            <div className="text-2xl font-black text-[#C69C38]">{weightStr}</div>
          </div>
        </div>
        
        <div className="bg-[#0B2146] text-white p-4 rounded-xl shadow-md text-sm flex gap-3 items-start">
          <span className="text-3xl">{emoji}</span>
          <div>
            <div className="font-bold text-[#C69C38] mb-1">Fakta Mencengangkan:</div>
            <div className="leading-relaxed">{factStr}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
