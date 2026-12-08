import { defineStore } from "pinia";
import { ref } from "vue";

export const useMapStore = defineStore("mapStore", () => {
  // MODELS
  const splitterModel = ref(25);
  const mobileSplitterModel = ref(35);
  const leftPanelInfo = ref(false);
  const rightPanelVis = ref(true);
  const leftDrawer = ref(true);
  const envJusticeTract = ref(false);
  const envJusticeTribe = ref(false);
  const selectedCounty = ref([]);
  const selectedCongressionalDistrict = ref([]);
  const selectedOwner = ref([]);
  const selectedHazardClassification = ref([]);
  const selectedCondition = ref([]);
  const mapDashboardOption = ref("map");
  const openContact = ref(false);
  const openDamFactsheet = ref(false);
  const displayLegend = ref(true);
  const dashboardInfo = ref(true);
  const mapInfo = ref(true);
  const overburdenedVis = ref(false);
  const waterbodiesAlert = ref(false);
  const waterbodiesVis = ref(false);
  const numberOfDams = ref(2632);
  const damNames = ref(null);
  const dashboardDams = ref([]);
  const selectedDashboardDam = ref(null);
  const totalMilesReconnected = ref(null);
  const numCompleted = ref(null);
  const sdrpCheckbox = ref(false);

  // FUNCTIONS
  function getLayersInfo() {
    // get and assign layers
    const webMap = document.querySelector("arcgis-map").view.map;
    console.log(webMap);
  }

  // Reset map/dashboard state to defaults (called when entering those pages)
  function resetMapState() {
    mapInfo.value = true;
    dashboardInfo.value = true;
    selectedDashboardDam.value = null;
    selectedCounty.value = [];
    selectedCongressionalDistrict.value = [];
    selectedOwner.value = [];
    selectedCondition.value = [];
    envJusticeTract.value = false;
    envJusticeTribe.value = false;
  }

  return {
    resetMapState,
    splitterModel,
    mobileSplitterModel,
    leftPanelInfo,
    rightPanelVis,
    leftDrawer,
    envJusticeTract,
    envJusticeTribe,
    selectedCounty,
    selectedCongressionalDistrict,
    selectedOwner,
    selectedHazardClassification,
    selectedCondition,
    mapDashboardOption,
    openContact,
    openDamFactsheet,
    displayLegend,
    dashboardInfo,
    mapInfo,
    overburdenedVis,
    waterbodiesAlert,
    waterbodiesVis,
    getLayersInfo,
    numberOfDams,
    damNames,
    dashboardDams,
    selectedDashboardDam,
    numCompleted,
    sdrpCheckbox,
    totalMilesReconnected,
  };
});
