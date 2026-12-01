<template>
  <div
    class="hero-banner q-ma-md shadow-2 overflow-hidden"
    style="border-radius: 8px"
  >
    <!-- <div class="hero-banner flex flex-center">
      <h1 class="text-bold banner-title text-center">
        <span style="font-weight: 300 !important"> WELCOME TO THE </span>
        <br />
        NEW JERSEY STATEWIDE DAM REMOVAL PARTNERSHIP
      </h1>
    </div> -->
    <q-resize-observer @resize="onResize" :debounce="0" />

    <q-splitter
      id="photos"
      v-model="splitterModel"
      :limits="[0, 100]"
      :style="splitterStyle"
      before-class="overflow-hidden"
      after-class="overflow-hidden"
    >
      <template #before>
        <img
          alt="Landscape photo"
          src="/public/banner.jpg"
          :width="width"
          style="height: 100%; object-fit: cover"
          class="absolute-top-left"
        />
      </template>

      <template #after>
        <img
          alt="Landscape photo in black and white"
          src="/public/header-bg-after.jpg"
          :width="width"
          style="height: 100%; object-fit: cover; object-position: 50% 35%"
          class="absolute-top-right"
        />
      </template>
    </q-splitter>

    <!-- Overlay -->
    <div class="hero-overlay">
      <!-- <div class="hero-content"> -->
      <div
        class="banner-title"
        style="
          text-align: center;
          color: white;
          font-weight: bold;
          font-size: clamp(1.5rem, 7vw, 3.5rem) !important;
          line-height: 1.2;
          overflow-wrap: break-word;
        "
      >
        <span style="font-weight: 300 !important"> WELCOME TO THE </span><br></br>
        NEW JERSEY STATEWIDE 
        DAM REMOVAL PARTNERSHIP
      </div>
      <!-- </div> -->
    </div>
  </div>

  <div style="margin: 50px 150px">
    <h4 class="text-primary">
      <span class="material-icons-outlined q-mr-sm text-primary"> people </span
      >Who we are
    </h4>
    <div style="font-size: 18px;">
      <div class="q-mb-lg">
        <b>The New Jersey Statewide Dam Removal Partnership (SDRP)</b> is a
        collaboration of nonprofits and government agencies that seeks to
        advance the removal of antiquated, dangerous or ecologically detrimental
        dams. Its members meet quarterly to discuss beneficial dam removal
        projects and to exchange information regarding policy, regulatory
        issues, funding and the practical considerations of dam removal. The
        SDRP also provides information to the public about how dams and dam
        removal may affect their communities and their lives. <br /><br />
        <b>Partners include:</b> American Rivers, Natural Resources Conservation
        Service (NRCS), Sustainable Raritan River Initiative, Raritan Headwaters
        Association, Musconetcong Watershed Association, The Nature Conservancy
        of New Jersey, The Watershed Institute, North Jersey RC&D, US Fish and
        Wildlife Service, NJ Department of Environmental Protection (NJDEP),
        Trout Unlimited
      </div>
      <div class="q-mt-md">
        <h4 class="text-primary">
          <span class="material-icons-outlined q-mr-sm text-primary">
            not_listed_location </span
          >Why Remove Dams?
        </h4>
        <div>
          Aging and obsolete dams can pose significant public safety risks due
          to structural deterioration, sediment buildup, and increased flooding
          threats associated with extreme weather events, while also creating
          hazards for recreationists through dangerous hydraulic conditions. In
          New Jersey, dams are regulated by the New Jersey Department of
          Environmental Protection's Bureau of Dam Safety, which oversees
          inspections, permitting, and, in certain emergency situations, may
          order or carry out dam removal to protect life and property. Dam
          removal is often a cost-effective alternative to long-term maintenance
          and can provide substantial environmental benefits by restoring river
          connectivity, improving water quality, enhancing fish migration, and
          creating new recreational opportunities.
        </div>
        <div class="text-center">
          <q-btn
            unelevated
            size="large"
            color="primary"
            class="q-mt-md"
            label="Learn More About Dam Removal"
            @click="navigateToWhyRemove"
          ></q-btn>
        </div>
      </div>

      <div class="q-mt-md">
        <h4 class="text-primary">
          <span class="material-icons-outlined q-mr-sm text-primary"> map </span
          >Where are New Jersey's Dams?
        </h4>
        <div>
          Explore the interactive map to see where dams are located, who owns them, and which ones are in your backyard. The map highlights dam locations throughout the state and provides key information for each project, including Dam Safety’s hazard classification, potential stream miles reconnected, and prioritization for dam removal. Each dam record is accompanied by a supporting report that offers a deeper look at the ecological, economic, and community benefits associated with the project. Aquatic barrier data are derived in part from the National Aquatic Connectivity Collaborative (NACC) National Aquatic Barrier Inventory & Prioritization Tool, compiled by the Southeast Aquatic Resources Partnership (SARP). Data are periodically updated and should be used for informational and planning purposes.
        </div>
        <div class="text-center">
          <q-btn
            unelevated
            size="large"
            color="primary"
            class="q-mt-md"
            label="Explore the Interactive Map"
            @click="navigateToMap"
          ></q-btn>
        </div>
      </div>
      <div class="q-mt-md">
        <h4 class="text-primary">
          <span class="material-icons-outlined q-mr-sm text-primary">
            people </span
          >Voices of Dam Removal
        </h4>
        <div>
          <div class="row justify-between voices-row">
            <div class="col-6 voices-text">
              In this short video series, we explore how local governments can
              play a pivotal role in restoring rivers through dam removal. This
              episode highlights the full story of the SDRP and collaborative
              process between government agencies, conservation organizations,
              and community members to remove outdated dams and revitalize
              freshwater ecosystems. <br /><br />Learn how local leaders are
              navigating funding, permitting, and public engagement—and how your
              town can get involved. Whether you're a municipal official,
              planner, or community advocate, this video offers insights and
              inspiration to help you take the next step toward a healthier
              river.

              <div class="text-center">
                <q-btn
                  unelevated
                  size="large"
                  color="primary"
                  class="q-mt-md"
                  label="View Full Series"
                  @click="navigateToVoices"
                ></q-btn>
              </div>
            </div>
            <div class="col-5 voices-video">
              <q-video
                :ratio="16 / 11.5"
                src="https://www.youtube.com/embed/8XqTcq08qsQ?si=DOIlK7YtOd1IVu1X"
                style="width: 100%"
              />
            </div>
          </div>
        </div>
      </div>
      <q-separator class="q-mt-xl" color="primary" />
      <div
        class="text-center q-mt-lg"
        style="align-items: center; justify-content: center"
      >
        <h4 class="text-primary">
          <!-- <span class="material-icons-outlined">
            contact_support
          </span> -->
          Have questions or want to learn more?
        </h4>
        <div class="text-center">
          <q-btn
            size="lg"
            color="primary"
            text-color="white"
            label="Contact NJ SDRP"
            icon="send"
            @click="ms.openContact = !ms.openContact"
          ></q-btn>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup>
import { useRouter } from "vue-router";
import { useMapStore } from "../../store/index";
import { computed, ref } from "vue";

const width = ref(400);
const splitterModel = ref(50); // start at 50%

const splitterStyle = computed(() => ({
  height: "40vh", // same height as the original hero banner (min-height: 40vh)
  width: width.value + "px",
}));

function onResize(info) {
  width.value = info.width;
}

const ms = useMapStore();

const router = useRouter();

const navigateToWhyRemove = () => {
  router.push({ name: "why-remove" });
};

const navigateToVoices = () => {
  router.push({ name: "videos" });
};

const navigateToMap = () => {
  router.push({ name: "map" });
};

const navigateToContact = () => {
  router.push({ name: "contact" });
};
</script>
<style scoped>
.col-6 {
  min-height: 190px;
}

.hero-banner {
  position: relative;
}

.hero-overlay {
  position: absolute;
  inset: 0;

  /* light grey overlay */
  background: rgba(0, 0, 0, 0.35);

  display: flex;
  align-items: center;
  justify-content: center;

  z-index: 10;

  /* allows splitter dragging through overlay */
  pointer-events: none;
}

.hero-content {
  /* text-align: center;
  color: white;
  font-weight: 300; */
  /* text-shadow: 0 1px 3px rgba(255, 255, 255, 0.8); */
}

/* Mobile: stack video between the title and the text */
@media (max-width: 700px) {
  .voices-row {
    flex-direction: column;
  }
  .voices-video {
    order: 1;
    width: 100%;
    flex: none;
    max-width: 100%;
    margin-bottom: 16px;
  }
  .voices-text {
    order: 2;
    width: 100%;
    flex: none;
    max-width: 100%;
    min-height: 0;
  }
}

:deep(.q-img) {
  height: 190px;
}

.action-btn {
  cursor: pointer;
}

.btn-label {
  height: 150px !important;
  box-shadow: 1px 1px 2px rgba(0, 0, 0, 0.3);
  border-radius: 4px;
}

.welcome-text {
  font-size: clamp(1.25rem, 4vw, 2rem);
  padding-top: 30px;
}

.hero-banner {
  /* min-height: 40vh;
  padding: 24px 16px;
  border-radius: 8px;
  background-image:
    linear-gradient(rgba(0, 0, 0, 0.35), rgba(0, 0, 0, 0.35)),
    url("/public/banner.JPG");
  background-size: cover;
  background-position: center;
  color: white; */
  position: relative;
}

/* .banner-title {
  margin: 0;
  width: 100%;
  font-size: clamp(1.5rem, 7vw, 3.5rem);
  line-height: 1.2;
  overflow-wrap: break-word;
} */

@media (max-width: 768px) {
  .banner-title {
    font-size: clamp(1.25rem, 5vw, 2rem);
  }
}

@media (max-width: 480px) {
  .banner-title {
    font-size: clamp(1rem, 4.5vw, 1.5rem);
  }

  .welcome-text {
    font-size: clamp(0.875rem, 3.5vw, 1.25rem);
  }
}
</style>
