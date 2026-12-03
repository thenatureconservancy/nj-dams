<template>
  <h2 id="header-title">Funding</h2>
  <div>
    Federal agencies often support dam removal projects including the National
    Oceanic and Atmospheric Administration (NOAA), the U.S. Fish and Wildlife
    Service (USFWS), Natural Resources Conservation Service (NRCS), and the U.S.
    Corps of Engineers (USACE). In some instances, settlement of state or
    federal natural resource damage claims can be a source of funds for dam
    removal. Of course, the dam owner may also contribute to the costs
    associated with removing their dam. Some examples of funding sources used in
    recent dam removals in New Jersey include:
    <div>
      <ul style="display: inline-block; text-align: left">
        <li>
          NJ Department of Environmental Protection (Office of Natural Resource
          Restoration)
        </li>
        <li>U.S. Fish and Wildlife Service</li>
        <li>USDA Natural Resources Conservation Service</li>
        <li>Corporate Wetlands Restoration Partnership</li>
        <li>National Fish and Wildlife Foundation</li>
        <li>Atlantic Coastal Fish Habitat Partnership</li>
        <li>Delaware Watershed Conservation Fund</li>
        <li>Tom’s of Maine</li>
        <li>Municipalities/Counties</li>
        <li>Donations from private funders</li>
      </ul>
      <div class="text-bold q-my-md">Current Funding Opportunities</div>
      <div class="q-mb-lg">
        <span class="text-primary text-bold"
          >NJ Corporate Wetlands Restoration Partnership (NJ-CWRP)*</span
        ><br />
        <a href="http://www.njcwrp.org/" target="_blank"
          >http://www.njcwrp.org/</a
        ><br />
        The New Jersey Corporate Wetlands Restoration Partnership (NJ-CWRP) is
        an innovative public-private initiative aimed at restoring, preserving,
        enhancing and protecting aquatic habitats throughout New Jersey.
        Bringing together corporations, federal and state agencies,
        non-governmental organizations and academia, the NJ-CWRP allows
        participants to contribute in a fundamental way to crucial projects
        involving New Jersey's coastal and island wetlands and aquatic habitats.
        Projects to date have included habitat restoration, marshlands, fish
        passages, dam removals, species protection, education and outreach and
        cultural and historic projects. Projects must be located on public lands
        and have a federal or state partner; sponsors are preferred to match at
        75%. Generally, project funding does not exceed $25,000.
      </div>
      <div class="q-mb-lg">
        <span class="text-primary text-bold"
          >The Nature Conservancy New Jersey: Dam Removal Small Grant
          Program</span
        ><br />
        <div class="funding-contact" @click="ms.openContact = !ms.openContact">
          Contact
        </div>
        TNC-NJ’s Dam Removal Small Grant Program will support the efforts of
        qualified non-profit organizations and New Jersey municipal and county
        government agencies to advance their dam removal projects on New Jersey
        public or private land (with written permission from the dam owner(s)
        and landowner(s)). Funding will not be awarded to individuals or
        for-profit organizations. Program participants will receive funding
        toward TNC’ approved dam removal related costs associated with their
        projects. Project costs may include feasibility, engineering,
        permitting, construction, and monitoring. Staff time is only eligible to
        non-profits. Available funding is $100,000 maximum.<br />
        For more information about the program and potential funding
        opportunities, please contact us through the njdams.org contact page.
      </div>
      <div class="q-mb-lg">
        <span class="text-primary text-bold"
          >The Nature Conservancy Appalachians: Free Rivers Accelerator Grant
          Program </span
        ><br />
        <div class="funding-contact" @click="ms.openContact = !ms.openContact">
          Contact
        </div>
        The Free Rivers Accelerator Grants Program is to provides catalytic,
        early-stage funding for dam removal projects with grant awards to
        eligible applicants to support early, difficult-to-fund phases of dam
        removal projects with the goal of helping advance a portfolio of
        priority projects towards construction across TNC’s 18-state Appalachian
        focal area (add map). Available funding is $50,000 maximum.<br />Grant
        awards are available to non-profit 501(c)(3) organizations with a
        conservation-related mission, accredited academic institutions,
        Federally Recognized Tribal Nations (as well as affiliated non-profits
        applying on their behalf), municipalities, and local public agencies.
        <br />The program geography includes all or portions of Maine, Vermont,
        New Hampshire, Massachusetts, Connecticut, New York, New Jersey,
        Pennsylvania, Ohio, Maryland, West Virginia, Virginia, Kentucky, North
        Carolina, South Carolina, Tennessee, Georgia, and Alabama.<br />
        For more information about the program and potential funding
        opportunities, please contact us through the njdams.org contact page.
      </div>
      <div class="text-center q-py-md">
        <q-btn
          unelevated
          size="large"
          label="Funding Sources for Dam Removals"
          href="/dam-funding.pdf"
          target="_blank"
          color="primary"
        />
      </div>
    </div>
  </div>
</template>
<script setup>
import { useMapStore } from "../../store/index";
const ms = useMapStore();
</script>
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

.funding-contact {
  cursor: pointer;
  text-decoration: underline;
  color: blue;
}
</style>
