export interface ServiceItem {
  id: string
  icon: string
}

export const commercialServices: ServiceItem[] = [
  { id: "officeCleaning", icon: "Building2" },
  { id: "receptionCommon", icon: "DoorOpen" },
  { id: "washroom", icon: "SprayCan" },
  { id: "breakroomKitchen", icon: "UtensilsCrossed" },
  { id: "floorCare", icon: "Sparkles" },
  { id: "carpetSpot", icon: "Brush" },
  { id: "interiorGlass", icon: "PanelTop" },
  { id: "garbageRecycling", icon: "Trash2" },
  { id: "postConstruction", icon: "HardHat" },
  { id: "strataCommon", icon: "Building" },
]

export const residentialServices: ServiceItem[] = [
  { id: "regularHome", icon: "Home" },
  { id: "deepCleaning", icon: "Sparkles" },
  { id: "moveInOut", icon: "PackageOpen" },
  { id: "condoApartment", icon: "Building2" },
  { id: "postRenovation", icon: "HardHat" },
  { id: "kitchenBathroom", icon: "ShowerHead" },
  { id: "dusting", icon: "Wind" },
  { id: "vacuumMopping", icon: "Sparkles" },
]

export const specializedServices: ServiceItem[] = [
  { id: "carpetShampoo", icon: "Brush" },
  { id: "upholstery", icon: "Sofa" },
  { id: "disinfection", icon: "ShieldCheck" },
  { id: "interiorWindows", icon: "PanelTop" },
  { id: "floorWaxing", icon: "Sparkles" },
  { id: "seasonalDeep", icon: "CalendarDays" },
]
