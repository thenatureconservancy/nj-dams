<template>
  <h2 id="header-title">
    Dam Removal Planning: <br />
    Public Data and Resources
  </h2>
  <div id="content">
    <q-list>
      <q-item clickable v-ripple href="#planning">
        <q-item-section>
          <q-item-label>Planning Tools</q-item-label>
        </q-item-section>
      </q-item>
      <q-item clickable v-ripple href="#fish">
        <q-item-section>
          <q-item-label>Fish Data</q-item-label>
        </q-item-section>
      </q-item>
      <q-item clickable v-ripple href="#surface">
        <q-item-section>
          <q-item-label>Surface Water Quality Data</q-item-label>
        </q-item-section>
      </q-item>
      <q-item clickable v-ripple href="#hydrology">
        <q-item-section>
          <q-item-label>Hydrology/Flooding</q-item-label>
        </q-item-section>
      </q-item>
      <q-item clickable v-ripple href="#endangered">
        <q-item-section>
          <q-item-label>Threatened & Endangered Species</q-item-label>
        </q-item-section>
      </q-item>
      <q-item clickable v-ripple href="#invasive">
        <q-item-section>
          <q-item-label>Invasive Species</q-item-label>
        </q-item-section>
      </q-item>
      <q-item clickable v-ripple href="#boundaries">
        <q-item-section>
          <q-item-label>Land Boundaries & Ownership</q-item-label>
        </q-item-section>
      </q-item>
      <q-item clickable v-ripple href="#historical">
        <q-item-section>
          <q-item-label>Historical & Cultural Resources</q-item-label>
        </q-item-section>
      </q-item>
      <q-item clickable v-ripple href="#wetlands">
        <q-item-section>
          <q-item-label>Wetlands</q-item-label>
        </q-item-section>
      </q-item>
      <q-item clickable v-ripple href="#contaminants">
        <q-item-section>
          <q-item-label>Contaminants</q-item-label>
        </q-item-section>
      </q-item>
    </q-list>
  </div>
  <div>
    <div class="q-my-sm" id="planning">
      <div class="text-bold">Planning Tools</div>
      <q-list class="q-ml-md" dense padding>
        <q-item
          clickable
          v-ripple
          href="https://tool.aquaticbarriers.org/priority/"
          target="_blank"
          class="text-primary"
        >
          <q-item-section
            >Prioritize dams and surveyed road/stream crossings | National
            Aquatic Barrier Inventory & Prioritization Tool</q-item-section
          >
        </q-item>
        <q-item
          clickable
          v-ripple
          href="https://nid.sec.usace.army.mil/"
          target="_blank"
          class="text-primary"
        >
          <q-item-section
            >National Inventory of Dams & Low-Head Dams
            Inventory</q-item-section
          >
        </q-item>
        <q-item
          clickable
          v-ripple
          href="https://dep.nj.gov/wlm/drec/dam-safety/"
          target="_blank"
          class="text-primary"
        >
          <q-item-section
            >NJDEP dam safety NJDEP| Watershed & Land Management | Dam
            Safety</q-item-section
          >
        </q-item>
        <q-item
          clickable
          v-ripple
          href="https://www.nj-map.com/"
          target="_blank"
          class="text-primary"
        >
          <q-item-section>NJ MAP</q-item-section>
        </q-item>
      </q-list>
    </div>
    <div class="q-my-sm" id="fish">
      <div class="text-bold">Fish Data</div>
      <q-list class="q-ml-md" dense padding>
        <q-item clickable v-ripple href="" target="_blank" class="text-primary">
          <q-item-section
            >DEP Freshwater Fisheries data - Contact info for Fisheries
            Biologists
          </q-item-section>
        </q-item>
        <q-item
          clickable
          v-ripple
          href="https://njogis-newjersey.opendata.arcgis.com/datasets/njdep::fish-index-of-biotic-integrity-for-new-jersey/explore?location=40.661513%2C-74.841576%2C4.00"
          target="_blank"
          class="text-primary"
        >
          <q-item-section
            >IBI data - Fish Index of Biotic Integrity for New Jersey | NJGIN
            Open Data</q-item-section
          >
        </q-item>
      </q-list>
    </div>
    <div class="q-my-sm" id="surface">
      <div class="text-bold">Surface Water Quality Data</div>
      <q-list class="q-ml-md" dense padding>
        <q-item
          clickable
          v-ripple
          href="https://dep.nj.gov/wms/bears/water-quality-assessment/integrated-report/"
          target="_blank"
          class="text-primary"
        >
          <q-item-section
            >NJDEP Integrated Water Quality Report
          </q-item-section>
        </q-item>
        <q-item
          clickable
          v-ripple
          href="https://dep.nj.gov/wms/bears/surface-water-quality-standards-swqs/"
          target="_blank"
          class="text-primary"
        >
          <q-item-section>Surface Water Quality Standards</q-item-section>
        </q-item>
        <q-item
          clickable
          v-ripple
          href="https://www.waterqualitydata.us/"
          target="_blank"
          class="text-primary"
        >
          <q-item-section>The Water Quality Portal</q-item-section>
        </q-item>
        <q-item
          clickable
          v-ripple
          href="https://njdep.rutgers.edu/continuous/"
          target="_blank"
          class="text-primary"
        >
          <q-item-section
            >NJDEP Division of Water Monitoring and Standards Continuous Data
            Monitoring Program</q-item-section
          >
        </q-item>
        <q-item
          clickable
          v-ripple
          href="https://waterdata.usgs.gov/blog/wdfn-centralized-water-data/"
          target="_blank"
          class="text-primary"
        >
          <q-item-section>USGS Water Data for the Nation</q-item-section>
        </q-item>
        <q-item
          clickable
          v-ripple
          href="https://db.ecosheds.org/viewer"
          target="_blank"
          class="text-primary"
        >
          <q-item-section>EcoSHEDS</q-item-section>
        </q-item>
        <div>Watershed Organizations</div>
        <q-item
          clickable
          v-ripple
          href="https://www.musconetcong.org/water-quality-data"
          target="_blank"
          class="text-primary"
        >
          <q-item-section
            >Musconetcong Watershed Association Water Quality
            Data</q-item-section
          >
        </q-item>
        <q-item
          clickable
          v-ripple
          href="https://www.raritanheadwaters.org/monitoring-water/surface-water/"
          target="_blank"
          class="text-primary"
        >
          <q-item-section>Surface Water - Raritan Headwaters</q-item-section>
        </q-item>
        <q-item
          clickable
          v-ripple
          href="https://njwatershedwatch.org/"
          target="_blank"
          class="text-primary"
        >
          <q-item-section
            >NJ Watershed Watch Network – Assisting New Jersey Community Water
            Monitoring Programs</q-item-section
          >
        </q-item>
        <q-item
          clickable
          v-ripple
          href="https://storymaps.arcgis.com/stories/d270b77851a74715831830e8aa5f94eb"
          target="_blank"
          class="text-primary"
        >
          <q-item-section
            >The Watershed Institute 2024 Clean Water Report
            Card</q-item-section
          >
        </q-item>
      </q-list>
    </div>
    <div class="q-my-sm" id="hydrology">
      <div class="text-bold">Hydrology/Flooding</div>
      <q-list class="q-ml-md" dense padding>
        <q-item
          clickable
          v-ripple
          href="https://www.usgs.gov/streamstats"
          target="_blank"
          class="text-primary"
        >
          <q-item-section>StreamStats | U.S. Geological Survey </q-item-section>
        </q-item>
        <q-item
          clickable
          v-ripple
          href="https://dashboard.waterdata.usgs.gov/app/nwd/en/?aoi=default"
          target="_blank"
          class="text-primary"
        >
          <q-item-section
            >USGS Gage Data USGS | National Water Dashboard</q-item-section
          >
        </q-item>
        <q-item
          clickable
          v-ripple
          href="https://www.fema.gov/flood-maps/national-flood-hazard-layer"
          target="_blank"
          class="text-primary"
        >
          <q-item-section>FEMA National Flood Hazard Layer</q-item-section>
        </q-item>
      </q-list>
    </div>
    <div class="q-my-sm" id="endangered">
      <div class="text-bold">Threatened and Endangered Species Info</div>
      <q-list class="q-ml-md" dense padding>
        <div>Federally Listed Species</div>
        <q-item
          clickable
          v-ripple
          href="https://ipac.ecosphere.fws.gov/"
          target="_blank"
          class="text-primary"
        >
          <q-item-section
            >Information for Planning and Consultation Tool IPaC:
            Home</q-item-section
          >
        </q-item>
        <q-item
          clickable
          v-ripple
          href="https://ecos.fws.gov/ecp/"
          target="_blank"
          class="text-primary"
        >
          <q-item-section>ECOSphere: Home</q-item-section>
        </q-item>
        <q-item
          clickable
          v-ripple
          href="https://www.fws.gov/service/esa-section-7-consultation"
          target="_blank"
          class="text-primary"
        >
          <q-item-section
            >ESA Section 7 Consultation | U.S. Fish & Wildlife
            Service</q-item-section
          >
        </q-item>
        <div>Landscape Project</div>
        <q-item
          clickable
          v-ripple
          href="https://experience.arcgis.com/experience/24e1435701b94fbab4fa7f789b2efad9/#widget_257=active_datasource_id:dataSource_6,center:-8315633.03120318%2C4908547.629420687%2C102100,scale:16769.656966441788,level:14.14247907328,rotation:0,viewpoint:%7B%22rotation%22%3A0%2C%22scale%22%3A16769.656966441788%2C%22targetGeometry%22%3A%7B%22spatialReference%22%3A%7B%22latestWkid%22%3A3857%2C%22wkid%22%3A102100%7D%2C%22x%22%3A-8315633.03120318%2C%22y%22%3A4908547.629420687%7D%7D"
          target="_blank"
          class="text-primary"
        >
          <q-item-section>New Jersey Landscape Project Explorer</q-item-section>
        </q-item>
        <q-item
          clickable
          v-ripple
          href="https://gisdata-njdep.opendata.arcgis.com/documents/23737f11172e4ee7814c10ec3b396916/about"
          target="_blank"
          class="text-primary"
        >
          <q-item-section
            >Landscape Project v3.4 (Download) | NJDEP Open Data</q-item-section
          >
        </q-item>
      </q-list>
    </div>
    <div class="q-my-sm" id="invasive">
      <div class="text-bold">Invasive Species</div>
      <q-list class="q-ml-md" dense padding>
        <q-item
          clickable
          v-ripple
          href="https://nas.er.usgs.gov/"
          target="_blank"
          class="text-primary"
        >
          <q-item-section>USGS Nonindigenous Aquatic Species </q-item-section>
        </q-item>
        <q-item
          clickable
          v-ripple
          href="https://www.fohvos.info/invasive-species-strike-team/interactive-map/"
          target="_blank"
          class="text-primary"
        >
          <q-item-section
            >New Jersey Invasive Species Strike Team Mapper</q-item-section
          >
        </q-item>
        <q-item
          clickable
          v-ripple
          href="https://www.eddmaps.org/"
          target="_blank"
          class="text-primary"
        >
          <q-item-section>EDDMaps</q-item-section>
        </q-item>
      </q-list>
    </div>
    <div class="q-my-sm" id="boundaries">
      <div class="text-bold">Land Boundaries and Ownership</div>
      <q-list class="q-ml-md" dense padding>
        <q-item
          clickable
          v-ripple
          href="https://www.arcgis.com/apps/webappviewer/index.html?id=3a4290e1b3d64094a8b8a127965ab43a"
          target="_blank"
          class="text-primary"
        >
          <q-item-section>NJ OGIS Property Explorer</q-item-section>
        </q-item>
        <q-item
          clickable
          v-ripple
          href="https://www.nj-map.com/parcels/parcels/?override=1&zoom=8&lat=40.1474&lng=-74.88135009765627&sc=0&show=1&basemap=Aerial%20Image%202020&layers=&ois=&oms=&po="
          target="_blank"
          class="text-primary"
        >
          <q-item-section>NJ MAP Parcel Explorer</q-item-section>
        </q-item>
      </q-list>
    </div>
    <div class="q-my-sm" id="historical">
      <div class="text-bold">Historical and Cultural Resources</div>
      <q-list class="q-ml-md" dense padding>
        <q-item
          clickable
          v-ripple
          href="https://www.arcgis.com/apps/webappviewer/index.html?id=6706acec2a7e46489f6d4dabba02fc9c"
          target="_blank"
          class="text-primary"
        >
          <q-item-section
            >NJ Historic Preservation Office’s Map Viewer for Cultural Resources
            Data - LUCY</q-item-section
          >
        </q-item>
      </q-list>
    </div>
    <div class="q-my-sm" id="wetlands">
      <div class="text-bold">Wetlands</div>
      <q-list class="q-ml-md" dense padding>
        <q-item
          clickable
          v-ripple
          href="https://gisdata-njdep.opendata.arcgis.com/datasets/7347a4dd87a74b9ba4de8f7b55b7d045_14/explore?location=40.377030%2C-74.798662%2C15"
          target="_blank"
          class="text-primary"
        >
          <q-item-section
            >Wetlands 2020 in New Jersey | NJDEP Open Data</q-item-section
          >
        </q-item>
        <q-item
          clickable
          v-ripple
          href="https://fwsprimary.wim.usgs.gov/wetlands/apps/wetlands-mapper/"
          target="_blank"
          class="text-primary"
        >
          <q-item-section>USFWS National Wetlands Inventory</q-item-section>
        </q-item>
      </q-list>
    </div>
    <div class="q-my-sm" id="contaminants">
      <div class="text-bold">Contaminants</div>
      <q-list class="q-ml-md" dense padding>
        <q-item
          clickable
          v-ripple
          href="https://gisdata-njdep.opendata.arcgis.com/datasets/b167bb2ae09c43f8ab9e954700be45d9_0/explore?location=40.139494%2C-74.736800%2C8"
          target="_blank"
          class="text-primary"
        >
          <q-item-section
            >Known Contaminated Site List for New Jersey | NJDEP Open
            Data</q-item-section
          >
        </q-item>
        <q-item
          clickable
          v-ripple
          href="https://ecos.fws.gov/ecdms4"
          target="_blank"
          class="text-primary"
        >
          <q-item-section
            >USFWS Wildlife & Environmental Contaminants Mapper</q-item-section
          >
        </q-item>
      </q-list>
    </div>
  </div>
</template>
<style scoped>
#header-title {
  border-left: 4px solid black;
  padding: 1rem;
  background-color: white;
  background-image: linear-gradient(
    45deg,
    white,
    rgb(238, 241, 238),
    rgb(166, 195, 166)
  ) !important;
  border-top-right-radius: 8px;
  border-bottom-right-radius: 8px;
}

#content {
  position: fixed;
  display: block;
  left: 20px;
  top: 80px;
}

#planning,
#fish,
#surface,
#hydrology,
#endangered,
#invasive,
#boundaries,
#historical,
#wetlands,
#contaminants {
  scroll-margin-top: 80px;
}

@media (max-width: 1439px) {
  #content {
    position: static;
    margin-bottom: 1rem;
  }
}
</style>
