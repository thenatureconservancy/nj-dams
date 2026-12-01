<template>
  <!-- <div id="header-title" class="shadow-1 text-center text-h5 q-mb-lg">
    Dams 101
  </div> -->
  <h2 id="header-title">Dam Removal 101</h2>
  <div id="content">
    <q-list>
      <q-item clickable v-ripple href="#what">
        <q-item-section>
          <q-item-label>What is a Dam?</q-item-label>
        </q-item-section>
      </q-item>
      <q-item clickable v-ripple href="#anatomy">
        <q-item-section>
          <q-item-label>Anatomy of a Dam</q-item-label>
        </q-item-section>
      </q-item>
      <q-item clickable v-ripple href="#purpose">
        <q-item-section>
          <q-item-label>Purpose of Dams</q-item-label>
        </q-item-section>
      </q-item>
      <q-item clickable v-ripple href="#vocabulary">
        <q-item-section>
          <q-item-label>Vocabulary</q-item-label>
        </q-item-section>
      </q-item>
      <!-- <q-item clickable v-ripple href="#video">
        <q-item-section>
          <q-item-label>Videos</q-item-label>
        </q-item-section>
      </q-item> -->
    </q-list>
  </div>
  <!-- <q-separator inset /> -->
  <div id="what" class="q-my-md">
    <div class="text-bold">What is a Dam?</div>
    <br />
    <div>
      There are a number of technical and legal definitions of a dam, but
      generally it is any structure that impounds or diverts water. In New
      Jersey, a dam is defined as any artificial dike, levee or other barrier,
      together with appurtenant works, which is constructed for the purpose of
      impounding water on a permanent or temporary basis, that raises the water
      level five feet or more above the usual, mean, low water height when
      measured from the downstream toe-of-dam to the emergency spillway crest
      or, in the absence of an emergency spillway, the top-of-dam.
    </div>
  </div>
  <q-separator inset />
  <div id="anatomy" class="q-my-md">
    <div class="text-bold">Anatomy of a Dam</div>
    <br />
    <div class="q-mb-md">
      There are several different types of dams. Below are three diagrams of
      common dams found in New Jersey. A more detailed description of the
      different types of dams can be found in the
      <a
        href="https://damsafety.s3.amazonaws.com/s3fs-public/files/FEMA%20Pocket%20Safety%20Guide%20911.pdf"
        target="_blank"
        >Pocket Safety Guide for Dams and Impoundments</a
      >.
    </div>
    <div class="dam-imgs">
      <div id="embankment"></div>
      <p class="text-center">
        <b>Embankment Dam</b> – Image provide by Pocket Safety Guide for Dams
        and Impoundments
      </p>
      <div id="concrete"></div>
      <p class="text-center">
        <b>Concrete Gravity Dam</b> – Image Provided by Pocket Safety Guide for
        Dams and Impoundments
      </p>
      <div id="earthen"></div>
      <p class="text-center">
        <b>Earthen Dam</b> – Image provided by the NJDEP Division of Dam Safety
      </p>
    </div>
  </div>
  <q-separator inset />
  <div id="purpose" class="q-my-md">
    <div class="text-bold">Purpose of Dams</div>
    <br />
    <div>
      Dams have existed since the dawn of the human race. Creating water storage
      for livestock and irrigation was the first reason to impound water. Over
      the past few centuries, dams became integral to humanity’s need for
      mechanical power. Water wheels were erected to run in confined raceways;
      their rotational power converted to mechanical energy that ground grain
      into flour and ran the early machines of commerce.
      <br /><br />
      The citizens of many early cities suffered tremendous health problems
      –cholera, diphtheria and worse – due to the pollution of local water
      sources. One solution was to dam remote pristine rivers and pipe water to
      the crowded population centers.
      <br /><br />
      Still other dams were created to provide flood storage. The agricultural
      miracle in California’s Central Valley could only happen when melted snow
      from the Sierra winters was stored for the growing season. Vast reservoirs
      in the Upper Delaware provide for the water needs of New York City. New
      Jersey is dotted with reservoirs behind dams that were built to serve our
      metropolitan centers over a century ago.
      <br /><br />
      Lake Hopatcong and Lake Musconetcong were built to provide power to
      operate the Morris Canal, an engineering marvel operated from the 1830’s
      until the 1920’s. Fortunes were created from the mountains of coal, iron
      and finished goods transported along the canal from Phillipsburg to Newark
      and Jersey City. The lake waters spun turbines that provided power to lift
      heavy barges up inclined planes between the canal sections.
      <br /><br />
      A great percentage of the most recently built dams, however, serve
      recreational purposes. Waterfront property always carries a premium. In
      New Jersey, the two large lakes of the Morris Canal, Lake Hopatcong and
      Lake Musconetcong, now serve as waterfront amenities to attractive
      lakeside communities.
      <br /><br />
      In the western parts of the US and Canada, dams provide a significant
      amount of the electrical power that is generated. Huge hydroelectric dams
      are considered to be ‘green’ since they do not create carbon dioxide or
      other airborne pollutants that contribute to changing world-wide climate
      patterns. However, as with all dams, there is a negative impact on the
      entire ecosystem when a dam interrupts the natural flow of a river.
    </div>
  </div>
  <q-separator inset />
  <div id="vocabulary" class="q-my-md">
    <div class="text-bold">Vocabulary</div>
    <br />
    <div>
      ABUTMENT: The part of the valley side against which the dam is
      constructed. May also refer to an artificial abutment sometimes
      constructed as a concrete wall. Right and left abutments are those on
      respective sides as an observer looks downstream.
      <br /><br />
      BASE WIDTH: The width of the dam measured along the dam/foundation
      interface.
      <br /><br />
      BREACH: An opening or a breakthrough of a dam sometimes caused by rapid
      erosion of a section of earth embankment by water.
      <br /><br />
      CONDUIT: A closed channel to convey the discharge through or under a dam.
      Usually pipes constructed of concrete or steel.
      <br /><br />
      CORE (IMPERVIOUS CORE) (IMPERVIOUS ZONE): A zone of material of low
      permeability in an embankment dam, hence the terms central core, inclined
      core, puddle clay core, and rolled clay core.
      <br /><br />
      CREST LENGTH: The developed length of the top of the dam. This includes
      the length of the spillway, powerhouse, navigation lock, fish pass, etc.,
      where these structures form part of the length of the dam. If detached
      from the dam, these structures should not be included.
      <br /><br />
      CREST OF DAM: The term crest of dam is often used when top of spillway and
      top of dam should be used for referring to the overflow section and dam
      proper, respectively.
      <br /><br />
      CUTOFF: An impervious construction by means of which seepage is reduced or
      prevented from passing through foundation material.
      <br /><br />
      CUTOFF WALL: A wall of impervious material, e.g., concrete, wood pilings,
      steel sheet piling, built into the foundation to reduce seepage under the
      dam.
      <br /><br />
      DRAINAGE LAYER OR BLANKET: A layer of pervious material placed directly
      over the foundation material or downstream slope to facilitate seepage
      drainage of the embankment. May also use an upstream blanket placed on the
      impoundment floor and upstream embankment to prevent seepage entering the
      dam.
      <br /><br />
      DRAWDOWN: The resultant lowering of water surface level due to release of
      water from the reservoir.
      <br /><br />
      EMBANKMENT: Fill material, usually earth or rock, placed with sloping
      sides.
      <br /><br />
      EMERGENCY ACTION PLAN: A predetermined plan of action to be taken to
      reduce the potential for property damage and loss of lives in an area
      affected by a dam break.
      <br /><br />
      FACE: With reference to a structure, the external surface that limits the
      structure, e.g., the face of the wall or dam.
      <br /><br />
      FLASHBOARDS: Lengths of timber, concrete, or steel placed on the crest of
      a spillway to raise the operating water level but that may be quickly
      removed in the event of a flood either by tripping a supporting device or
      by designing the flashboard supports to fail under specified conditions.
      <br /><br />
      FOUNDATION OF DAM: The natural material on which the dam structure is
      placed.
      <br /><br />
      FREEBOARD: The vertical distance from the water surface to the lowest
      elevation at which water would flow over the dam at a section not designed
      to be overflowed.
      <br /><br />
      GATE: In general, a device in which a leaf or member is moved across the
      waterway from an external position to control or stop the flow.
      <br /><br />
      CREST GATE (SPILLWAY GATE): A gate on the crest of a spillway that
      controls overflow or reservoir water level.
      <br /><br />
      FLAP GATE: A gate hinged along one edge, usually either the top or bottom
      edge. Examples of bottom-hinged flap gates are tilting gates and fish
      belly gates so called from their shape in cross section.
      <br /><br />
      OUTLET GATE: A gate controlling the outflow of water from a reservoir.
      <br /><br />
      RADIAL GATE (TAINTER GATE): A gate with a curved upstream plate and radial
      arms hinged to piers or other supporting structures.
      <br /><br />
      SLIDE GATE (SLUICE GATE): A gate that can be opened or closed by sliding
      in supporting guides.
      <br /><br />
      HEEL OF DAM: The junction of the upstream face of a gravity or arch dam
      with the foundation surface. In the case of an embankment dam the junction
      is referred to as the upstream toe of the dam.
      <br /><br />
      INTAKE: Any structure in a reservoir, dam, or river through which water
      can be drawn into an outlet pipe, flume, etc.
      <br /><br />
      LOW LEVEL OUTLET (BOTTOM OUTLET): An opening at a low level from the
      reservoir generally used for emptying the impoundment.
      <br /><br />
      OUTLET: An opening through which water can be freely discharged for a
      particular purpose from a reservoir.
      <br /><br />
      PERVIOUS ZONE: A part of the cross section of an embankment dam comprising
      material of high permeability.
      <br /><br />
      RIPRAP: A layer of large uncoursed stones, broken rock, or precast blocks
      placed in random fashion on the upstream slope of an embankment dam, on a
      reservoir shore, or on the sides of a channel as a protection against wave
      and ice action.
      <br /><br />
      SEEPAGE COLLAR: A projecting collar usually of concrete or steel built
      around the outside of a pipe, tunnel, or conduit, under an embankment dam,
      to lengthen the seepage path along the outer surface of the conduit.
      <br /><br />
      SPILLWAY: A structure over or through which flood flows are discharged. If
      the flow is controlled by gates, it is considered a controlled spillway;
      if the elevation of the spillway crest is the only control, it is
      considered an uncontrolled spillway.
      <br /><br />
      AUXILIARY SPILLWAY (EMERGENCY SPILLWAY): A secondary spillway designed to
      operate only during exceptionally large floods.
      <br /><br />
      OGEE SPILLWAY (OGEE SECTION): An overflow spillway, which in cross section
      the crest, downstream slope, and bucket have an “S” or ogee form of curve.
      The shape is intended to match the underside of the nappe at its upper
      extremities.
      <br /><br />
      SPILLWAY CHANNEL (SPILLWAY TUNNEL): A channel or tunnel conveying water
      from the spillway to the river downstream.
      <br /><br />
      STOPLOGS: Large logs, timbers or steel beams placed on top of each other
      with their ends held in guides on each side of a channel or conduit so as
      to provide a cheaper or more easily handled means of temporary closure
      than a bulkhead gate.
      <br /><br />
      STRUCTURAL HEIGHT: The vertical distance from the lowest point of natural
      ground on the downstream side of the dam to the highest part of the dam
      which would impound water.
      <br /><br />
      TOE OF DAM: The junction of the downstream face of a dam with the natural
      ground surface. This is also referred to as the downstream toe. For an
      embankment dam the junction of the upstream face with ground surface is
      called the upstream toe.
      <br /><br />
      TOP OF DAM: The elevation of the upper most surface of a dam, usually a
      road or walkway, excluding any parapet wall, railings, etc.
      <br /><br />
      TOP THICKNESS (TOP WIDTH): The thickness or width of a dam at the top of
      the dam. In general, the term thickness is used for gravity and arch dams,
      width is used for other dams.
      <br /><br />
      TRAINING WALL: A wall built to confine or guide the flow of water.
      <br /><br />
      TRASH RACK: A screen comprising metal or reinforced concrete bars located
      in the waterway at an intake so as to prevent the ingress of floating or
      submerged debris.
      <br /><br />
      Source:
      <a href="/basic-terms-of-dam-characteristics.pdf" target="_blank"
        >Basic Terms of Dam Characteristics</a
      >
    </div>
  </div>
  <!-- <q-separator inset /><br />
  <div id="video" class="text-bold">Videos</div>
  <div id="videos" class="q-my-md">
    <div>
      <q-video
        :ratio="16 / 9"
        src="https://www.youtube.com/embed/cCQiaT1KcPo"
      />
      <div class="text-caption q-mb-lg">
        This video was produced in 2001 as a result of a collaborative effort
        between American Rivers, Trout Unlimited, River Alliance of Wisconsin,
        Natural Resources Council of Maine, Atlantic Salmon Federation, and the
        National Park Service.
      </div>
    </div>
    <div>
      <q-video
        :ratio="16 / 9"
        src="https://www.youtube.com/embed/Sg2wxsYtzOs"
      />
      <div class="text-caption q-mb-lg">
        Undamming the Hudson River is a short documentary film by National
        Geographic filmmaker Jon Bowermaster showcasing Riverkeeper’s efforts to
        restore natural habitat by eliminating obsolete dams throughout the
        Hudson River Estuary. Undamming the Hudson River was made possible by
        funding from Patagonia. Learn more at
        <a href="https://www.riverkeeper.org/dam-removal" target="_blank"
          >https://www.riverkeeper.org/dam-removal</a
        >
      </div>
    </div>
    <div>
      <q-video
        :ratio="16 / 9"
        src="https://www.youtube.com/embed/F3I4IzL4amE"
      />
      <div class="text-caption q-mb-lg">
        As part of the project to remove the Weston Mill Dam and restore
        migratory fish passage on the Millstone River in central New Jersey,
        this video documents the fascinating history of Weston Mill (built in
        the mid-1740s), the efforts to preserve the surviving mill foundation
        walls, and an assessment of the discovered mill-related artifacts. Video
        by John W. Jengo, PG
      </div>
    </div>
  </div> -->
</template>
<style scoped>
/* #header-title {
  height: 100px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #f5f5f5;
  border-radius: 4px;
}
*/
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

#what,
#anatomy,
#purpose,
#vocabulary,
#video {
  scroll-margin-top: 80px;
}

#videos > div {
  max-width: 889px;
  margin: auto;
}

#embankment {
  background-image: url("/embankment-dam-diagram.png");
  background-size: contain;
  background-repeat: no-repeat;
  background-position: center;
  width: 70%;
  height: 300px;
  margin: auto;
}

#concrete {
  background-image: url("/concrete-dam.png");
  background-size: contain;
  background-repeat: no-repeat;
  background-position: center;
  width: 70%;
  height: 300px;
  margin: auto;
}

#earthen {
  background-image: url("/thumbnail_embankment-cross-section.jpg");
  background-size: contain;
  background-repeat: no-repeat;
  background-position: center;
  width: 70%;
  height: 300px;
  margin: auto;
}

#content {
  position: fixed;
  display: block;
  left: 20px;
  top: 80px;
}

@media (max-width: 1439px) {
  #content {
    position: static;
    margin-bottom: 1rem;
  }
}
</style>
