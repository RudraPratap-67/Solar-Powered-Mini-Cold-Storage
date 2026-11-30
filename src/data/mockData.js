/**
 * SIH26005: Solar-Powered Smart Mini Cold Storage System for Fresh Vegetables (NER)
 * Exact Domain Entities & Attributes mapped strictly from UML Class & State Diagrams
 */

// Enumerations from Class & State Diagrams
export const VegetableCategories = {
  LEAFY_GREENS: 'LeafyGreens',
  ROOT_VEGETABLES: 'RootVegetables',
  FRUITS_AND_GOURDS: 'FruitsAndGourds'
};

export const ChamberStates = {
  IDLE: 'Idle',
  COOLING_ACTIVE: 'CoolingActive',
  POWER_ALERT: 'PowerAlert'
};

export const FarmerTypes = {
  SMALLHOLDER: 'SmallholderFarmer',
  FPO: 'FPOFarmer'
};

export const BatchStatuses = {
  BATCH_STORED: 'BatchStored',
  BATCH_RELEASED: 'BatchReleased'
};

export const PowerModes = {
  SOLAR_DIRECT: 'SolarDirect',
  BATTERY_BACKUP: 'BatteryBackup'
};

// Initial Cold Chambers (Located across NER rural aggregation clusters)
export const initialColdChambers = [
  {
    ChamberId: 'CC-01',
    Name: 'Chamber 1 (High Humidity - Leafy Greens)',
    TargetTemp: 3.5, // °C
    CurrentTemp: 3.8, // °C
    Humidity: 94, // %
    TotalCapacityKg: 1000,
    AvailableCapacityKg: 420,
    VegetableCategory: VegetableCategories.LEAFY_GREENS,
    State: ChamberStates.COOLING_ACTIVE,
    Location: 'Ri-Bhoi Agro Hub, Meghalaya',
    SensorHealth: 'Healthy'
  },
  {
    ChamberId: 'CC-02',
    Name: 'Chamber 2 (Low Moisture - Root Vegetables)',
    TargetTemp: 11.0, // °C
    CurrentTemp: 11.2, // °C
    Humidity: 78, // %
    TotalCapacityKg: 1500,
    AvailableCapacityKg: 650,
    VegetableCategory: VegetableCategories.ROOT_VEGETABLES,
    State: ChamberStates.COOLING_ACTIVE,
    Location: 'Mawkyrwat Ginger Cluster, Meghalaya',
    SensorHealth: 'Healthy'
  },
  {
    ChamberId: 'CC-03',
    Name: 'Chamber 3 (Controlled Atmosphere - Gourds & Citrus)',
    TargetTemp: 8.0, // °C
    CurrentTemp: 8.4, // °C
    Humidity: 85, // %
    TotalCapacityKg: 1200,
    AvailableCapacityKg: 890,
    VegetableCategory: VegetableCategories.FRUITS_AND_GOURDS,
    State: ChamberStates.COOLING_ACTIVE,
    Location: 'Golaghat Horticulture Center, Assam',
    SensorHealth: 'Healthy'
  },
  {
    ChamberId: 'CC-04',
    Name: 'Chamber 4 (Standby / Eco Reserve)',
    TargetTemp: 5.0,
    CurrentTemp: 18.0,
    Humidity: 60,
    TotalCapacityKg: 1000,
    AvailableCapacityKg: 1000,
    VegetableCategory: VegetableCategories.LEAFY_GREENS,
    State: ChamberStates.IDLE,
    Location: 'Kohima District Depot, Nagaland',
    SensorHealth: 'Standby'
  }
];

// Initial Farmers (Smallholders & Farmer Producer Organizations in NER)
export const initialFarmers = [
  {
    FarmerId: 101,
    Name: 'Banteilang Nongrum',
    Village: 'Nongpoh, Ri-Bhoi',
    PhoneNumber: 9862145890,
    FarmerType: FarmerTypes.SMALLHOLDER,
    FpoId: null,
    BulkQuotaKg: 0,
    SubsidizedRatePercent: 20 // 20% North East Smallholder Subsidy
  },
  {
    FarmerId: 102,
    Name: 'Priyanka Gogoi',
    Village: 'Bokakhat, Golaghat',
    PhoneNumber: 9435012345,
    FarmerType: FarmerTypes.FPOFarmer,
    FpoId: 501,
    BulkQuotaKg: 5000,
    FpoName: 'Kaziranga Organic Spices FPC',
    SubsidizedRatePercent: 30
  },
  {
    FarmerId: 103,
    Name: 'Lalremruata Colney',
    Village: 'Champhai, Mizoram',
    PhoneNumber: 9862890123,
    FarmerType: FarmerTypes.SMALLHOLDER,
    FpoId: null,
    BulkQuotaKg: 0,
    SubsidizedRatePercent: 20
  },
  {
    FarmerId: 104,
    Name: 'Imnameren Jamir',
    Village: 'Mokokchung, Nagaland',
    PhoneNumber: 9436123456,
    FarmerType: FarmerTypes.FPOFarmer,
    FpoId: 502,
    BulkQuotaKg: 4000,
    FpoName: 'Naga Hill Chilli Growers Collective',
    SubsidizedRatePercent: 30
  }
];

// Initial Storage Batches
export const initialStorageBatches = [
  {
    BatchId: 'BAT-2026-001',
    FarmerId: 101,
    ChamberId: 'CC-01',
    VegetableName: 'Organic Mustard Greens (Lai Saag)',
    VegetableCategory: VegetableCategories.LEAFY_GREENS,
    EntryDate: '2026-11-25T09:30:00.000Z',
    ExpectedRetrievalDate: '2026-12-05T18:00:00.000Z',
    WeightKg: 280,
    StorageFee: 420.00,
    PaymentMethod: 'UPI',
    Status: BatchStatuses.BATCH_STORED,
    FarmerName: 'Banteilang Nongrum'
  },
  {
    BatchId: 'BAT-2026-002',
    FarmerId: 102,
    ChamberId: 'CC-02',
    VegetableName: 'Lakadong High-Curcumin Turmeric',
    VegetableCategory: VegetableCategories.ROOT_VEGETABLES,
    EntryDate: '2026-11-26T11:15:00.000Z',
    ExpectedRetrievalDate: '2026-12-15T16:00:00.000Z',
    WeightKg: 500,
    StorageFee: 750.00,
    PaymentMethod: 'Cash',
    Status: BatchStatuses.BATCH_STORED,
    FarmerName: 'Priyanka Gogoi'
  },
  {
    BatchId: 'BAT-2026-003',
    FarmerId: 104,
    ChamberId: 'CC-01',
    VegetableName: 'Naga King Chilli (Bhut Jolokia Fresh Pods)',
    VegetableCategory: VegetableCategories.LEAFY_GREENS,
    EntryDate: '2026-11-27T14:00:00.000Z',
    ExpectedRetrievalDate: '2026-12-07T12:00:00.000Z',
    WeightKg: 300,
    StorageFee: 450.00,
    PaymentMethod: 'Card',
    Status: BatchStatuses.BATCH_STORED,
    FarmerName: 'Imnameren Jamir'
  },
  {
    BatchId: 'BAT-2026-004',
    FarmerId: 103,
    ChamberId: 'CC-03',
    VegetableName: 'Khasi Mandarin Oranges',
    VegetableCategory: VegetableCategories.FRUITS_AND_GOURDS,
    EntryDate: '2026-11-20T08:00:00.000Z',
    ExpectedRetrievalDate: '2026-11-29T10:00:00.000Z',
    WeightKg: 310,
    StorageFee: 465.00,
    PaymentMethod: 'Cash',
    Status: BatchStatuses.BATCH_RELEASED,
    FarmerName: 'Lalremruata Colney'
  }
];

// Initial Solar Power Unit Status
export const initialSolarPowerUnit = {
  SolarOutputKw: 4.85, // Current generation in kW (5kW peak solar microgrid)
  BatteryChargePercent: 92, // Percentage %
  PowerMode: PowerModes.SOLAR_DIRECT, // SolarDirect or BatteryBackup
  Status: 'Optimal', // Optimal | LowBatteryAlert | BackupActive
  DailyEnergyGeneratedKwh: 26.4,
  CurrentLoadKw: 2.10,
  SolarInverterEfficiency: 96.5, // %
  GridStatus: 'Off-Grid Autonomous Solar Micro-Installation'
};

// Initial System Notifications
export const initialNotifications = [
  {
    id: 'NOTIF-01',
    type: 'climate',
    level: 'info',
    title: 'Climate Regulation Stable',
    message: 'Chamber CC-01 reached target temperature (3.5°C) and humidity (94%).',
    timestamp: '10 mins ago',
    read: false
  },
  {
    id: 'NOTIF-02',
    type: 'solar',
    level: 'success',
    title: 'Peak Solar Direct Mode Active',
    message: 'Solar array generating 4.85 kW. Mini cold chambers operating on 100% clean solar power.',
    timestamp: '35 mins ago',
    read: false
  },
  {
    id: 'NOTIF-03',
    type: 'booking',
    level: 'info',
    title: 'New Storage Batch Booked',
    message: 'Farmer Imnameren Jamir stored 300 kg of Naga King Chilli in Chamber CC-01.',
    timestamp: '2 hours ago',
    read: true
  },
  {
    id: 'NOTIF-04',
    type: 'retrieval',
    level: 'info',
    title: 'Batch Successfully Released',
    message: 'Batch BAT-2026-004 released to Lalremruata Colney after payment of ₹465.',
    timestamp: 'Yesterday',
    read: true
  }
];
