import React, { useState, useMemo } from 'react';
import { Plus, Minus, Trash2, ChevronDown } from 'lucide-react';

type ComponentData = {
  id: string;
  category: string;
  brand: string;
  name: string;
  watts: number;
};

const COMPONENT_DB: ComponentData[] = [
  // Intel CPUs
  { id: 'i9-14900k', category: 'CPU', brand: 'Intel', name: 'Core i9-14900K', watts: 253 },
  { id: 'i7-14700k', category: 'CPU', brand: 'Intel', name: 'Core i7-14700K', watts: 253 },
  { id: 'i5-14600k', category: 'CPU', brand: 'Intel', name: 'Core i5-14600K', watts: 181 },
  { id: 'i9-13900k', category: 'CPU', brand: 'Intel', name: 'Core i9-13900K', watts: 253 },
  { id: 'i7-13700k', category: 'CPU', brand: 'Intel', name: 'Core i7-13700K', watts: 253 },
  { id: 'i5-13600k', category: 'CPU', brand: 'Intel', name: 'Core i5-13600K', watts: 181 },
  { id: 'i9-12900k', category: 'CPU', brand: 'Intel', name: 'Core i9-12900K', watts: 241 },
  { id: 'i7-12700k', category: 'CPU', brand: 'Intel', name: 'Core i7-12700K', watts: 190 },
  { id: 'i5-12600k', category: 'CPU', brand: 'Intel', name: 'Core i5-12600K', watts: 150 },
  { id: 'i9-11900k', category: 'CPU', brand: 'Intel', name: 'Core i9-11900K', watts: 250 },
  { id: 'i9-10900k', category: 'CPU', brand: 'Intel', name: 'Core i9-10900K', watts: 250 },
  { id: 'i9-9900k', category: 'CPU', brand: 'Intel', name: 'Core i9-9900K', watts: 130 },
  
  // AMD CPUs
  { id: 'r9-7950x', category: 'CPU', brand: 'AMD', name: 'Ryzen 9 7950X', watts: 170 },
  { id: 'r9-7900x', category: 'CPU', brand: 'AMD', name: 'Ryzen 9 7900X', watts: 170 },
  { id: 'r7-7700x', category: 'CPU', brand: 'AMD', name: 'Ryzen 7 7700X', watts: 105 },
  { id: 'r5-7600x', category: 'CPU', brand: 'AMD', name: 'Ryzen 5 7600X', watts: 105 },
  { id: 'r9-5950x', category: 'CPU', brand: 'AMD', name: 'Ryzen 9 5950X', watts: 105 },
  { id: 'r9-5900x', category: 'CPU', brand: 'AMD', name: 'Ryzen 9 5900X', watts: 105 },
  { id: 'r7-5800x', category: 'CPU', brand: 'AMD', name: 'Ryzen 7 5800X', watts: 105 },
  { id: 'r5-5600x', category: 'CPU', brand: 'AMD', name: 'Ryzen 5 5600X', watts: 65 },
  { id: 'r9-3950x', category: 'CPU', brand: 'AMD', name: 'Ryzen 9 3950X', watts: 105 },
  { id: 'r9-3900x', category: 'CPU', brand: 'AMD', name: 'Ryzen 9 3900X', watts: 105 },

  // Nvidia GPUs
  { id: 'rtx-4090', category: 'GPU', brand: 'Nvidia', name: 'RTX 4090', watts: 450 },
  { id: 'rtx-4080', category: 'GPU', brand: 'Nvidia', name: 'RTX 4080', watts: 320 },
  { id: 'rtx-4070ti', category: 'GPU', brand: 'Nvidia', name: 'RTX 4070 Ti', watts: 285 },
  { id: 'rtx-4070', category: 'GPU', brand: 'Nvidia', name: 'RTX 4070', watts: 200 },
  { id: 'rtx-3090ti', category: 'GPU', brand: 'Nvidia', name: 'RTX 3090 Ti', watts: 450 },
  { id: 'rtx-3090', category: 'GPU', brand: 'Nvidia', name: 'RTX 3090', watts: 350 },
  { id: 'rtx-3080ti', category: 'GPU', brand: 'Nvidia', name: 'RTX 3080 Ti', watts: 350 },
  { id: 'rtx-3080', category: 'GPU', brand: 'Nvidia', name: 'RTX 3080', watts: 320 },
  { id: 'rtx-3070ti', category: 'GPU', brand: 'Nvidia', name: 'RTX 3070 Ti', watts: 290 },
  { id: 'rtx-3070', category: 'GPU', brand: 'Nvidia', name: 'RTX 3070', watts: 220 },
  { id: 'rtx-3060ti', category: 'GPU', brand: 'Nvidia', name: 'RTX 3060 Ti', watts: 200 },
  { id: 'rtx-3060', category: 'GPU', brand: 'Nvidia', name: 'RTX 3060', watts: 170 },
  { id: 'rtx-2080ti', category: 'GPU', brand: 'Nvidia', name: 'RTX 2080 Ti', watts: 250 },
  { id: 'rtx-2080', category: 'GPU', brand: 'Nvidia', name: 'RTX 2080', watts: 215 },
  { id: 'rtx-2070', category: 'GPU', brand: 'Nvidia', name: 'RTX 2070', watts: 175 },
  { id: 'rtx-2060', category: 'GPU', brand: 'Nvidia', name: 'RTX 2060', watts: 160 },
  { id: 'gtx-1080ti', category: 'GPU', brand: 'Nvidia', name: 'GTX 1080 Ti', watts: 250 },
  { id: 'gtx-1080', category: 'GPU', brand: 'Nvidia', name: 'GTX 1080', watts: 180 },
  { id: 'gtx-1070', category: 'GPU', brand: 'Nvidia', name: 'GTX 1070', watts: 150 },
  { id: 'gtx-1060', category: 'GPU', brand: 'Nvidia', name: 'GTX 1060', watts: 120 },

  // AMD GPUs
  { id: 'rx-7900xtx', category: 'GPU', brand: 'AMD', name: 'RX 7900 XTX', watts: 355 },
  { id: 'rx-7900xt', category: 'GPU', brand: 'AMD', name: 'RX 7900 XT', watts: 315 },
  { id: 'rx-7800xt', category: 'GPU', brand: 'AMD', name: 'RX 7800 XT', watts: 263 },
  { id: 'rx-7700xt', category: 'GPU', brand: 'AMD', name: 'RX 7700 XT', watts: 245 },
  { id: 'rx-6950xt', category: 'GPU', brand: 'AMD', name: 'RX 6950 XT', watts: 335 },
  { id: 'rx-6900xt', category: 'GPU', brand: 'AMD', name: 'RX 6900 XT', watts: 300 },
  { id: 'rx-6800xt', category: 'GPU', brand: 'AMD', name: 'RX 6800 XT', watts: 300 },
  { id: 'rx-6800', category: 'GPU', brand: 'AMD', name: 'RX 6800', watts: 250 },
  { id: 'rx-6700xt', category: 'GPU', brand: 'AMD', name: 'RX 6700 XT', watts: 230 },
  { id: 'rx-5700xt', category: 'GPU', brand: 'AMD', name: 'RX 5700 XT', watts: 225 },
  { id: 'rx-580', category: 'GPU', brand: 'AMD', name: 'RX 580', watts: 185 },

  // ASICs
  { id: 'antminer-s21', category: 'ASIC', brand: 'Antminer', name: 'Antminer S21', watts: 3500 },
  { id: 'antminer-s19xp', category: 'ASIC', brand: 'Antminer', name: 'Antminer S19 XP', watts: 3010 },
  { id: 'antminer-s19pro', category: 'ASIC', brand: 'Antminer', name: 'Antminer S19 Pro', watts: 3250 },
  { id: 'antminer-s19jpro', category: 'ASIC', brand: 'Antminer', name: 'Antminer S19j Pro', watts: 3050 },
  { id: 'antminer-l7', category: 'ASIC', brand: 'Antminer', name: 'Antminer L7', watts: 3425 },
  { id: 'antminer-s17', category: 'ASIC', brand: 'Antminer', name: 'Antminer S17', watts: 2385 },
  { id: 'antminer-s9', category: 'ASIC', brand: 'Antminer', name: 'Antminer S9', watts: 1320 },

  // Mainboards
  { id: 'mb-eatx', category: 'Mainboard', brand: 'Generic', name: 'E-ATX Motherboard', watts: 70 },
  { id: 'mb-atx', category: 'Mainboard', brand: 'Generic', name: 'ATX Motherboard', watts: 50 },
  { id: 'mb-matx', category: 'Mainboard', brand: 'Generic', name: 'Micro-ATX Motherboard', watts: 40 },
  { id: 'mb-itx', category: 'Mainboard', brand: 'Generic', name: 'Mini-ITX Motherboard', watts: 30 },
];

type SelectedComponent = ComponentData & {
  quantity: number;
  uid: string;
};

type Tier = {
  id: string;
  span: number | null;
  rate: number;
};

const formatCurrency = (num: number) => {
  return new Intl.NumberFormat('th-TH', { style: 'currency', currency: 'THB', minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(num).replace('THB', '฿');
};

const formatNumber = (num: number) => {
  return new Intl.NumberFormat('th-TH', { maximumFractionDigits: 2 }).format(num);
};

export default function App() {
  const [selectedComponents, setSelectedComponents] = useState<SelectedComponent[]>([]);
  const [additionalWatts, setAdditionalWatts] = useState<number>(0);
  
  const [tiers, setTiers] = useState<Tier[]>([
    { id: '1', span: 150, rate: 3.95 },
    { id: '2', span: 250, rate: 4.2218 },
    { id: '3', span: null, rate: 4.4217 },
  ]);
  
  const [ftCharge, setFtCharge] = useState<number>(-0.1623);
  const [serviceFee, setServiceFee] = useState<number>(38.22);
  const [vatRate, setVatRate] = useState<number>(7);
  
  const [daysPerWeek, setDaysPerWeek] = useState<number>(7);
  const [hoursPerDay, setHoursPerDay] = useState<number>(24);

  // Selector State
  const [activeCategory, setActiveCategory] = useState<string>('CPU');
  const [activeBrand, setActiveBrand] = useState<string>('Intel');
  const [isSelectorOpen, setIsSelectorOpen] = useState(false);

  const categories = Array.from(new Set(COMPONENT_DB.map(c => c.category)));
  const brandsForCategory = Array.from(new Set(COMPONENT_DB.filter(c => c.category === activeCategory).map(c => c.brand)));
  const availableComponents = COMPONENT_DB.filter(c => c.category === activeCategory && c.brand === activeBrand);

  // Ensure active brand is valid when category changes
  React.useEffect(() => {
    const brands = Array.from(new Set(COMPONENT_DB.filter(c => c.category === activeCategory).map(c => c.brand)));
    if (!brands.includes(activeBrand) && brands.length > 0) {
      setActiveBrand(brands[0]);
    }
  }, [activeCategory]);

  const addComponent = (comp: ComponentData) => {
    setSelectedComponents(prev => [
      ...prev,
      { ...comp, quantity: 1, uid: Date.now().toString() + Math.random().toString() }
    ]);
    setIsSelectorOpen(false);
  };

  const removeComponent = (uid: string) => {
    setSelectedComponents(prev => prev.filter(c => c.uid !== uid));
  };

  const updateQuantity = (uid: string, quantity: number) => {
    if (quantity < 1) return;
    setSelectedComponents(prev => prev.map(c => c.uid === uid ? { ...c, quantity } : c));
  };

  const addTier = () => {
    const newTiers = [...tiers];
    newTiers.splice(newTiers.length - 1, 0, { id: Date.now().toString(), span: 100, rate: 0 });
    setTiers(newTiers);
  };

  const removeTier = (index: number) => {
    if (tiers.length <= 1 || index === tiers.length - 1) return;
    const newTiers = tiers.filter((_, i) => i !== index);
    setTiers(newTiers);
  };

  const updateTier = (index: number, field: keyof Tier, value: number) => {
    const newTiers = [...tiers];
    newTiers[index] = { ...newTiers[index], [field]: value };
    setTiers(newTiers);
  };

  // Calculations
  const totalComponentWatts = selectedComponents.reduce((sum, c) => sum + (c.watts * c.quantity), 0);
  const totalWatts = totalComponentWatts + additionalWatts;

  const dailyUnits = (totalWatts * hoursPerDay) / 1000;
  
  // Using the exact math from the reference image (applying tier formula to each period's units independently)
  // This is technically incorrect for real-world billing, but matches the requested tool's behavior.
  const calculateCostForUnits = (units: number) => {
    let remainingUnits = units;
    let totalCost = 0;

    for (const tier of tiers) {
      if (tier.span === null) {
        totalCost += remainingUnits * tier.rate;
        break;
      } else {
        const unitsInTier = Math.min(remainingUnits, tier.span);
        totalCost += unitsInTier * tier.rate;
        remainingUnits -= unitsInTier;
        if (remainingUnits <= 0) break;
      }
    }
    return totalCost;
  };

  const periods = useMemo(() => {
    // Note: The reference image uses 4 weeks = 1 month (28 days)
    const weeklyUnits = dailyUnits * daysPerWeek;
    const monthlyUnits = weeklyUnits * 4;
    const yearlyUnits = monthlyUnits * 12;

    const calcPeriod = (units: number, isMonthlyBase: boolean = false) => {
      const energyCost = calculateCostForUnits(units);
      // Service fee is applied monthly in reality, but the image shows 0 for daily/weekly, 38.22 monthly, 458.64 yearly
      const periodServiceFee = isMonthlyBase ? serviceFee : 0;
      const periodFt = units * ftCharge;
      const totalBeforeVat = energyCost + periodServiceFee + periodFt;
      const vat = totalBeforeVat * (vatRate / 100);
      const grandTotal = totalBeforeVat + vat;

      return {
        units,
        energyCost,
        serviceFee: periodServiceFee,
        ft: periodFt,
        totalBeforeVat,
        vat,
        grandTotal
      };
    };

    return {
      daily: calcPeriod(dailyUnits, false),
      weekly: calcPeriod(weeklyUnits, false),
      monthly: {
        ...calcPeriod(monthlyUnits, true),
        serviceFee: serviceFee // Force service fee for monthly
      },
      yearly: {
        ...calcPeriod(yearlyUnits, true),
        serviceFee: serviceFee * 12 // Force service fee for yearly
      }
    };
  }, [dailyUnits, daysPerWeek, tiers, ftCharge, serviceFee, vatRate]);

  // Fix the service fee logic for the periods object to exactly match the image
  periods.monthly.totalBeforeVat = periods.monthly.energyCost + serviceFee + periods.monthly.ft;
  periods.monthly.vat = periods.monthly.totalBeforeVat * (vatRate / 100);
  periods.monthly.grandTotal = periods.monthly.totalBeforeVat + periods.monthly.vat;

  periods.yearly.totalBeforeVat = periods.yearly.energyCost + (serviceFee * 12) + periods.yearly.ft;
  periods.yearly.vat = periods.yearly.totalBeforeVat * (vatRate / 100);
  periods.yearly.grandTotal = periods.yearly.totalBeforeVat + periods.yearly.vat;


  return (
    <div className="min-h-screen pb-20">
      {/* Header */}
      <div className="py-12 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-slate-700">คำนวณค่าไฟฟ้า</h1>
      </div>

      <div className="max-w-5xl mx-auto px-4 space-y-8">
        {/* Main Input Card */}
        <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6 md:p-8 space-y-8">
          
          {/* Component Selection */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 border-b border-slate-100 pb-8">
            <div className="text-slate-600 font-medium pt-2">การใช้ไฟฟ้าจาก<br/>อุปกรณ์</div>
            <div className="md:col-span-3 space-y-4">
              
              {/* Category Tabs */}
              <div className="flex flex-wrap gap-2">
                {categories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-6 py-2 rounded text-sm font-medium transition-colors ${
                      activeCategory === cat 
                        ? 'bg-sky-400 text-white' 
                        : 'bg-sky-200 text-sky-800 hover:bg-sky-300'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Brand Tabs */}
              <div className="flex flex-wrap gap-2">
                {brandsForCategory.map(brand => (
                  <button
                    key={brand}
                    onClick={() => setActiveBrand(brand)}
                    className={`px-6 py-2 rounded text-sm font-medium transition-colors ${
                      activeBrand === brand 
                        ? 'bg-sky-500 text-white' 
                        : 'bg-sky-400 text-white hover:bg-sky-500'
                    }`}
                  >
                    {brand}
                  </button>
                ))}
              </div>

              {/* Component Dropdown/Selector */}
              <div className="relative">
                <button 
                  onClick={() => setIsSelectorOpen(!isSelectorOpen)}
                  className="w-full flex items-center justify-between px-4 py-2 border border-slate-300 rounded bg-white text-slate-700 hover:bg-slate-50"
                >
                  <span>เลือกอุปกรณ์เพื่อเพิ่ม...</span>
                  <ChevronDown className="w-5 h-5 text-slate-400" />
                </button>
                
                {isSelectorOpen && (
                  <div className="absolute z-10 w-full mt-1 bg-white border border-slate-200 rounded shadow-lg max-h-60 overflow-y-auto">
                    {availableComponents.map(comp => (
                      <button
                        key={comp.id}
                        onClick={() => addComponent(comp)}
                        className="w-full text-left px-4 py-2 hover:bg-sky-50 text-slate-700 border-b border-slate-100 last:border-0 flex justify-between"
                      >
                        <span>{comp.name}</span>
                        <span className="text-slate-500">{comp.watts} W</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Selected Components Table */}
              {selectedComponents.length > 0 && (
                <div className="mt-6 overflow-x-auto">
                  <table className="w-full text-sm text-left">
                    <thead className="text-slate-500 border-b border-slate-200">
                      <tr>
                        <th className="pb-3 font-medium">ชื่ออุปกรณ์</th>
                        <th className="pb-3 font-medium text-center w-24">จำนวน</th>
                        <th className="pb-3 font-medium text-right">การใช้ไฟฟ้า</th>
                        <th className="pb-3 font-medium text-right">รวม</th>
                        <th className="pb-3 font-medium text-center w-12"></th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {selectedComponents.map(comp => (
                        <tr key={comp.uid} className="text-slate-700">
                          <td className="py-3">{comp.name}</td>
                          <td className="py-3">
                            <input 
                              type="number" 
                              min="1"
                              value={comp.quantity}
                              onChange={(e) => updateQuantity(comp.uid, parseInt(e.target.value) || 1)}
                              className="w-full px-2 py-1 border border-slate-300 rounded text-center"
                            />
                          </td>
                          <td className="py-3 text-right">{comp.watts} W</td>
                          <td className="py-3 text-right">{comp.watts * comp.quantity} W</td>
                          <td className="py-3 text-center">
                            <button onClick={() => removeComponent(comp.uid)} className="text-red-400 hover:text-red-600">
                              <Trash2 className="w-4 h-4 mx-auto" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>

          {/* Additional Watts */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 border-b border-slate-100 pb-8 items-center">
            <div className="text-slate-600 font-medium">การใช้ไฟฟ้าเพิ่มเติม</div>
            <div className="md:col-span-3">
              <div className="flex">
                <input 
                  type="number" 
                  value={additionalWatts || ''}
                  onChange={(e) => setAdditionalWatts(parseFloat(e.target.value) || 0)}
                  className="flex-1 px-4 py-2 border border-slate-300 rounded-l focus:outline-none focus:border-sky-500"
                  placeholder="0"
                />
                <span className="bg-slate-400 text-white px-4 py-2 rounded-r">W / ชั่วโมง</span>
              </div>
            </div>
          </div>

          {/* Electricity Rates */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 border-b border-slate-100 pb-8">
            <div className="text-slate-600 font-medium pt-2">ราคาไฟฟ้า</div>
            <div className="md:col-span-3 space-y-3">
              
              {tiers.map((tier, index) => (
                <div key={tier.id} className="flex flex-wrap md:flex-nowrap gap-2 items-center">
                  <div className="flex flex-1 min-w-[200px]">
                    {tier.span === null ? (
                      <span className="flex-1 px-4 py-2 border border-slate-300 rounded-l bg-white text-slate-700">
                        {tiers[index-1] ? (tiers[index-1].span || 0) + (index > 1 && tiers[index-2].span ? tiers[index-2].span! : 0) : 0}
                      </span>
                    ) : (
                      <input 
                        type="number" 
                        value={tier.span || ''}
                        onChange={(e) => updateTier(index, 'span', parseFloat(e.target.value) || 0)}
                        className="flex-1 px-4 py-2 border border-slate-300 rounded-l focus:outline-none focus:border-sky-500"
                      />
                    )}
                    <span className="bg-slate-400 text-white px-4 py-2 rounded-r whitespace-nowrap">
                      {tier.span === null ? 'หน่วย ขึ้นไป' : index === 0 ? 'หน่วย แรก' : 'หน่วย ต่อไป'}
                    </span>
                  </div>
                  <div className="flex flex-1 min-w-[200px]">
                    <span className="bg-slate-400 text-white px-4 py-2 rounded-l">฿</span>
                    <input 
                      type="number" 
                      step="0.0001"
                      value={tier.rate || ''}
                      onChange={(e) => updateTier(index, 'rate', parseFloat(e.target.value) || 0)}
                      className="flex-1 px-4 py-2 border border-slate-300 rounded-r focus:outline-none focus:border-sky-500"
                    />
                  </div>
                </div>
              ))}

              <div className="flex gap-2">
                <button onClick={addTier} className="flex-1 bg-sky-500 hover:bg-sky-600 text-white py-2 rounded flex justify-center items-center transition-colors">
                  <Plus className="w-5 h-5" />
                </button>
                <button onClick={() => removeTier(tiers.length - 2)} disabled={tiers.length <= 1} className="flex-1 bg-red-500 hover:bg-red-600 disabled:bg-red-300 disabled:cursor-not-allowed text-white py-2 rounded flex justify-center items-center transition-colors">
                  <Minus className="w-5 h-5" />
                </button>
              </div>

              <div className="flex flex-wrap md:flex-nowrap gap-2 items-center pt-2">
                <span className="bg-slate-400 text-white px-4 py-2 rounded-l whitespace-nowrap">ค่า Ft</span>
                <input 
                  type="number" 
                  step="0.0001"
                  value={ftCharge}
                  onChange={(e) => setFtCharge(parseFloat(e.target.value) || 0)}
                  className="flex-1 px-4 py-2 border-y border-slate-300 focus:outline-none focus:border-sky-500"
                />
                <span className="bg-slate-400 text-white px-4 py-2 rounded-r whitespace-nowrap">บาท/หน่วย</span>
              </div>

              <div className="flex flex-wrap md:flex-nowrap gap-2 items-center">
                <span className="bg-slate-400 text-white px-4 py-2 rounded-l whitespace-nowrap">ค่าบริการรายเดือน</span>
                <input 
                  type="number" 
                  step="0.01"
                  value={serviceFee}
                  onChange={(e) => setServiceFee(parseFloat(e.target.value) || 0)}
                  className="flex-1 px-4 py-2 border-y border-slate-300 focus:outline-none focus:border-sky-500"
                />
                <span className="bg-slate-400 text-white px-4 py-2 rounded-r whitespace-nowrap">บาท</span>
              </div>

              <div className="flex flex-wrap md:flex-nowrap gap-2 items-center">
                <span className="bg-slate-400 text-white px-4 py-2 rounded-l whitespace-nowrap">ภาษีมูลค่าเพิ่ม</span>
                <input 
                  type="number" 
                  value={vatRate}
                  onChange={(e) => setVatRate(parseFloat(e.target.value) || 0)}
                  className="flex-1 px-4 py-2 border-y border-slate-300 focus:outline-none focus:border-sky-500"
                />
                <span className="bg-slate-400 text-white px-4 py-2 rounded-r whitespace-nowrap">%</span>
              </div>
              
              <div className="text-xs text-slate-500 mt-2">
                *** หมายเหตุ : อ้างอิงตามเว็บไซต์ การไฟฟ้านครหลวง
              </div>
            </div>
          </div>

          {/* Operating Time */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-center">
            <div className="text-slate-600 font-medium">ระยะเวลาที่เครื่อง<br/>ทำงาน</div>
            <div className="md:col-span-3 space-y-3">
              <div className="flex flex-wrap md:flex-nowrap gap-4">
                <div className="flex flex-1">
                  <input 
                    type="number" 
                    min="1" max="7"
                    value={daysPerWeek}
                    onChange={(e) => setDaysPerWeek(parseFloat(e.target.value) || 0)}
                    className="flex-1 px-4 py-2 border border-slate-300 rounded-l focus:outline-none focus:border-sky-500"
                  />
                  <span className="bg-slate-400 text-white px-4 py-2 rounded-r whitespace-nowrap">วัน/อาทิตย์</span>
                </div>
                <div className="flex flex-1">
                  <input 
                    type="number" 
                    min="1" max="24"
                    value={hoursPerDay}
                    onChange={(e) => setHoursPerDay(parseFloat(e.target.value) || 0)}
                    className="flex-1 px-4 py-2 border border-slate-300 rounded-l focus:outline-none focus:border-sky-500"
                  />
                  <span className="bg-slate-400 text-white px-4 py-2 rounded-r whitespace-nowrap">ชั่วโมง/วัน</span>
                </div>
              </div>
              <div className="text-xs text-slate-500">
                *** หมายเหตุ : ระบบจะคำนวณการทำงาน 4 สัปดาห์ใน 1 เดือน
              </div>
            </div>
          </div>

        </div>

        {/* Ad Banners Placeholder */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map(i => (
            <div key={i} className="bg-white border border-slate-200 rounded p-4 text-center text-sm text-slate-500 shadow-sm">
              <div className="mb-1">ตำแหน่งโฆษณา S{i}</div>
              <div className="text-sky-600">สนใจติดต่อ Phumin Devp</div>
            </div>
          ))}
        </div>

        {/* Report Section */}
        <div className="pt-8">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-700 text-center mb-8">รายงานค่าไฟฟ้า</h2>
          
          <div className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden">
            <div className="p-6 border-b border-slate-200">
              <h3 className="text-xl font-bold text-slate-700">รายงานค่าไฟฟ้า</h3>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left whitespace-nowrap">
                <thead>
                  <tr className="text-slate-600">
                    <th className="px-6 py-4 font-medium">รายการ</th>
                    <th className="px-6 py-4 font-medium">รายวัน</th>
                    <th className="px-6 py-4 font-medium">รายสัปดาห์</th>
                    <th className="px-6 py-4 font-medium">รายเดือน</th>
                    <th className="px-6 py-4 font-medium">รายปี</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  <tr className="bg-slate-50">
                    <td className="px-6 py-4 font-medium flex items-center gap-2">
                      <Plus className="w-4 h-4" /> ไฟฟ้าที่ใช้
                    </td>
                    <td className="px-6 py-4">{formatNumber(periods.daily.units)}</td>
                    <td className="px-6 py-4">{formatNumber(periods.weekly.units)}</td>
                    <td className="px-6 py-4">{formatNumber(periods.monthly.units)}</td>
                    <td className="px-6 py-4">{formatNumber(periods.yearly.units)}</td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4">ค่าพลังงานไฟฟ้า</td>
                    <td className="px-6 py-4">{formatCurrency(periods.daily.energyCost)}</td>
                    <td className="px-6 py-4">{formatCurrency(periods.weekly.energyCost)}</td>
                    <td className="px-6 py-4">{formatCurrency(periods.monthly.energyCost)}</td>
                    <td className="px-6 py-4">{formatCurrency(periods.yearly.energyCost)}</td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4">ค่าบริการรายเดือน</td>
                    <td className="px-6 py-4">{formatCurrency(periods.daily.serviceFee)}</td>
                    <td className="px-6 py-4">{formatCurrency(periods.weekly.serviceFee)}</td>
                    <td className="px-6 py-4">{formatCurrency(periods.monthly.serviceFee)}</td>
                    <td className="px-6 py-4">{formatCurrency(periods.yearly.serviceFee)}</td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4">ค่า Ft</td>
                    <td className="px-6 py-4">{formatCurrency(periods.daily.ft)}</td>
                    <td className="px-6 py-4">{formatCurrency(periods.weekly.ft)}</td>
                    <td className="px-6 py-4">{formatCurrency(periods.monthly.ft)}</td>
                    <td className="px-6 py-4">{formatCurrency(periods.yearly.ft)}</td>
                  </tr>
                  <tr className="bg-sky-500 text-white font-medium">
                    <td className="px-6 py-4">รวมค่าไฟฟ้า</td>
                    <td className="px-6 py-4">{formatCurrency(periods.daily.totalBeforeVat)}</td>
                    <td className="px-6 py-4">{formatCurrency(periods.weekly.totalBeforeVat)}</td>
                    <td className="px-6 py-4">{formatCurrency(periods.monthly.totalBeforeVat)}</td>
                    <td className="px-6 py-4">{formatCurrency(periods.yearly.totalBeforeVat)}</td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4">ภาษีมูลค่าเพิ่ม ({vatRate}%)</td>
                    <td className="px-6 py-4">{formatCurrency(periods.daily.vat)}</td>
                    <td className="px-6 py-4">{formatCurrency(periods.weekly.vat)}</td>
                    <td className="px-6 py-4">{formatCurrency(periods.monthly.vat)}</td>
                    <td className="px-6 py-4">{formatCurrency(periods.yearly.vat)}</td>
                  </tr>
                  <tr className="bg-lime-500 text-white font-bold">
                    <td className="px-6 py-4">ค่าไฟฟ้ารวม</td>
                    <td className="px-6 py-4">{formatCurrency(periods.daily.grandTotal)}</td>
                    <td className="px-6 py-4">{formatCurrency(periods.weekly.grandTotal)}</td>
                    <td className="px-6 py-4">{formatCurrency(periods.monthly.grandTotal)}</td>
                    <td className="px-6 py-4">{formatCurrency(periods.yearly.grandTotal)}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

