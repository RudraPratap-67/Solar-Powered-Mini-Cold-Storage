import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  initialColdChambers,
  initialFarmers,
  initialStorageBatches,
  initialSolarPowerUnit,
  initialNotifications,
  ChamberStates,
  BatchStatuses,
  PowerModes,
  FarmerTypes
} from '../data/mockData';

const StorageContext = createContext(null);

const STORAGE_KEYS = {
  CHAMBERS: 'sih26005_chambers',
  FARMERS: 'sih26005_farmers',
  BATCHES: 'sih26005_batches',
  SOLAR: 'sih26005_solar',
  NOTIFICATIONS: 'sih26005_notifications',
  CURRENT_FARMER: 'sih26005_current_farmer'
};

export const StorageProvider = ({ children }) => {
  // Load persisted states or initialize with mock defaults
  const [coldChambers, setColdChambers] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.CHAMBERS);
    return saved ? JSON.parse(saved) : initialColdChambers;
  });

  const [farmers, setFarmers] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.FARMERS);
    return saved ? JSON.parse(saved) : initialFarmers;
  });

  const [storageBatches, setStorageBatches] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.BATCHES);
    return saved ? JSON.parse(saved) : initialStorageBatches;
  });

  const [solarPowerUnit, setSolarPowerUnit] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.SOLAR);
    return saved ? JSON.parse(saved) : initialSolarPowerUnit;
  });

  const [notifications, setNotifications] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.NOTIFICATIONS);
    return saved ? JSON.parse(saved) : initialNotifications;
  });

  const [currentFarmer, setCurrentFarmer] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.CURRENT_FARMER);
    return saved ? JSON.parse(saved) : initialFarmers[0];
  });

  // Sync to localStorage whenever state changes
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.CHAMBERS, JSON.stringify(coldChambers));
  }, [coldChambers]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.FARMERS, JSON.stringify(farmers));
  }, [farmers]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.BATCHES, JSON.stringify(storageBatches));
  }, [storageBatches]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.SOLAR, JSON.stringify(solarPowerUnit));
  }, [solarPowerUnit]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    if (currentFarmer) {
      localStorage.setItem(STORAGE_KEYS.CURRENT_FARMER, JSON.stringify(currentFarmer));
    } else {
      localStorage.removeItem(STORAGE_KEYS.CURRENT_FARMER);
    }
  }, [currentFarmer]);

  // UML Class Diagram Operations: StorageController & StorageBatch
  const calculateFee = (weightKg, days = 7, farmerType = FarmerTypes.SMALLHOLDER) => {
    const baseRatePerKgPerDay = 0.25; // ₹0.25 per kg per day (subsidized for NER farmers)
    const rawCost = weightKg * baseRatePerKgPerDay * Math.max(1, days);
    
    // Subsidies & discounts from UML Class Diagram
    if (farmerType === FarmerTypes.SMALLHOLDER) {
      // SmallholderFarmer.GetSubsidyRate() -> 20% NER Govt Subsidy
      return Number((rawCost * 0.80).toFixed(2));
    } else if (farmerType === FarmerTypes.FPO) {
      // FPOFarmer.ApplyBulkDiscount(WeightKg) -> 30% Bulk FPO member discount
      return Number((rawCost * 0.70).toFixed(2));
    }
    return Number(rawCost.toFixed(2));
  };

  const checkCapacity = (chamberId, weightKg) => {
    const chamber = coldChambers.find(c => c.ChamberId === chamberId);
    if (!chamber) return { available: false, error: 'Chamber not found' };
    if (chamber.AvailableCapacityKg < weightKg) {
      return { 
        available: false, 
        error: `Insufficient space in ${chamber.Name}. Only ${chamber.AvailableCapacityKg} kg available.` 
      };
    }
    return { available: true, chamber };
  };

  const bookSlot = ({
    farmerId,
    chamberId,
    vegetableName,
    vegetableCategory,
    weightKg,
    days = 7,
    paymentMethod = 'Cash'
  }) => {
    const numericWeight = parseFloat(weightKg);
    const capacityCheck = checkCapacity(chamberId, numericWeight);
    if (!capacityCheck.available) {
      return { success: false, message: capacityCheck.error };
    }

    const farmer = farmers.find(f => f.FarmerId === parseInt(farmerId)) || currentFarmer;
    const chamber = capacityCheck.chamber;
    const fee = calculateFee(numericWeight, days, farmer?.FarmerType);

    const now = new Date();
    const retrieval = new Date();
    retrieval.setDate(now.getDate() + days);

    const newBatchId = `BAT-2026-${String(storageBatches.length + 1).padStart(3, '0')}`;
    const newBatch = {
      BatchId: newBatchId,
      FarmerId: farmer ? farmer.FarmerId : 101,
      ChamberId: chamberId,
      VegetableName: vegetableName,
      VegetableCategory: vegetableCategory || chamber.VegetableCategory,
      EntryDate: now.toISOString(),
      ExpectedRetrievalDate: retrieval.toISOString(),
      WeightKg: numericWeight,
      StorageFee: fee,
      PaymentMethod: paymentMethod,
      Status: BatchStatuses.BATCH_STORED,
      FarmerName: farmer ? farmer.Name : 'Registered Farmer'
    };

    // Update chamber available capacity and state
    setColdChambers(prev =>
      prev.map(c =>
        c.ChamberId === chamberId
          ? {
              ...c,
              AvailableCapacityKg: c.AvailableCapacityKg - numericWeight,
              State: ChamberStates.COOLING_ACTIVE
            }
          : c
      )
    );

    // Append batch
    setStorageBatches(prev => [newBatch, ...prev]);

    // Send Alert / Add Notification (StorageController.SendAlert)
    const newNotification = {
      id: `NOTIF-${Date.now()}`,
      type: 'booking',
      level: 'info',
      title: 'Produce Storage Confirmed',
      message: `${farmer ? farmer.Name : 'Farmer'} successfully booked ${numericWeight} kg of ${vegetableName} in ${chamber.Name}.`,
      timestamp: 'Just now',
      read: false
    };
    setNotifications(prev => [newNotification, ...prev]);

    return {
      success: true,
      batch: newBatch,
      message: `Batch ${newBatchId} registered and cooling cycle initiated.`
    };
  };

  const releaseBatch = (batchId, paymentMethod = 'Cash') => {
    const batch = storageBatches.find(b => b.BatchId === batchId);
    if (!batch) {
      return { success: false, message: 'Batch ID not found.' };
    }
    if (batch.Status === BatchStatuses.BATCH_RELEASED) {
      return { success: false, message: 'Batch has already been released.' };
    }

    // Restore capacity in chamber
    setColdChambers(prev =>
      prev.map(c =>
        c.ChamberId === batch.ChamberId
          ? {
              ...c,
              AvailableCapacityKg: Math.min(c.TotalCapacityKg, c.AvailableCapacityKg + batch.WeightKg)
            }
          : c
      )
    );

    // Update batch status
    const updatedBatches = storageBatches.map(b =>
      b.BatchId === batchId
        ? { ...b, Status: BatchStatuses.BATCH_RELEASED, PaymentMethod: paymentMethod }
        : b
    );
    setStorageBatches(updatedBatches);

    // Add retrieval alert
    const newNotification = {
      id: `NOTIF-${Date.now()}`,
      type: 'retrieval',
      level: 'success',
      title: 'Batch Retrieval Complete',
      message: `Batch ${batchId} (${batch.WeightKg} kg of ${batch.VegetableName}) released successfully. Storage fee of ₹${batch.StorageFee} processed via ${paymentMethod}.`,
      timestamp: 'Just now',
      read: false
    };
    setNotifications(prev => [newNotification, ...prev]);

    return {
      success: true,
      batch: { ...batch, Status: BatchStatuses.BATCH_RELEASED },
      message: `Batch ${batchId} released successfully.`
    };
  };

  // Farmer Authentication & Registration (Class Diagram: Farmer.Register, Farmer.UpdateDetails)
  const authenticateFarmer = (identifier) => {
    const found = farmers.find(
      f => f.FarmerId === parseInt(identifier) || String(f.PhoneNumber) === String(identifier)
    );
    if (found) {
      setCurrentFarmer(found);
      return { success: true, farmer: found };
    }
    return { success: false, message: 'Farmer not registered with this ID or Mobile Number.' };
  };

  const registerFarmer = ({ name, village, phoneNumber, farmerType, fpoId, bulkQuotaKg }) => {
    const newId = 100 + farmers.length + 1;
    const newFarmer = {
      FarmerId: newId,
      Name: name,
      Village: village,
      PhoneNumber: parseInt(phoneNumber),
      FarmerType: farmerType || FarmerTypes.SMALLHOLDER,
      FpoId: fpoId ? parseInt(fpoId) : null,
      BulkQuotaKg: bulkQuotaKg ? parseInt(bulkQuotaKg) : 0,
      SubsidizedRatePercent: farmerType === FarmerTypes.FPO ? 30 : 20
    };
    setFarmers(prev => [...prev, newFarmer]);
    setCurrentFarmer(newFarmer);
    return { success: true, farmer: newFarmer };
  };

  // Solar & Climate Controls (SolarPowerUnit.SwitchToBatteryBackup, RegulateClimate)
  const switchPowerMode = (mode) => {
    setSolarPowerUnit(prev => ({
      ...prev,
      PowerMode: mode,
      Status: mode === PowerModes.BATTERY_BACKUP ? 'BackupActive' : 'Optimal'
    }));
  };

  const regulateClimate = (chamberId, targetTemp, humidity) => {
    setColdChambers(prev =>
      prev.map(c =>
        c.ChamberId === chamberId
          ? {
              ...c,
              TargetTemp: parseFloat(targetTemp),
              Humidity: humidity ? parseInt(humidity) : c.Humidity,
              State: ChamberStates.COOLING_ACTIVE
            }
          : c
      )
    );
  };

  const markNotificationRead = (id) => {
    setNotifications(prev =>
      prev.map(n => (n.id === id ? { ...n, read: true } : n))
    );
  };

  // Reset to initial demo mock data (crucial for viva presentations)
  const resetToMockData = () => {
    setColdChambers(initialColdChambers);
    setFarmers(initialFarmers);
    setStorageBatches(initialStorageBatches);
    setSolarPowerUnit(initialSolarPowerUnit);
    setNotifications(initialNotifications);
    setCurrentFarmer(initialFarmers[0]);
    Object.values(STORAGE_KEYS).forEach(key => localStorage.removeItem(key));
  };

  return (
    <StorageContext.Provider
      value={{
        coldChambers,
        farmers,
        storageBatches,
        solarPowerUnit,
        notifications,
        currentFarmer,
        setCurrentFarmer,
        authenticateFarmer,
        registerFarmer,
        bookSlot,
        releaseBatch,
        checkCapacity,
        calculateFee,
        regulateClimate,
        switchPowerMode,
        markNotificationRead,
        resetToMockData
      }}
    >
      {children}
    </StorageContext.Provider>
  );
};

export const useStorage = () => {
  const context = useContext(StorageContext);
  if (!context) {
    throw new Error('useStorage must be used within a StorageProvider');
  }
  return context;
};
