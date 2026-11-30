<script setup lang="ts">
import { asset } from '@/services/qsd/qsdData'

defineOptions({
  name: 'BlogArticle'
})
</script>

<template>
  <article class="blog-article">
    <div class="blog-article__meta">
      <img :src="asset('blog-clock.svg')" alt="" />
      <span>September 30, 2026 / By kavinhou</span>
    </div>

    <p class="blog-article__lead">
      Battery incidents are uncommon when an electric tricycle uses a matched pack, charger, BMS,
      wiring system, and operating procedure. However, a damaged or mismanaged battery can escalate
      quickly, so fleet buyers need controls that start before shipment and continue through
      charging, storage, inspection, and incident response. This guide explains what you should
      specify, what your operators should watch for, and when a vehicle must be taken out of
      service.
    </p>

    <h2>Why Battery Fire Risk Needs a System-Level Approach</h2>
    <p>
      An electric-tricycle battery does not operate alone. Cells, busbars, fuses, contactors, the
      battery-management system, charger, vehicle controller, connectors, cable routing, enclosure,
      and cooling or ventilation all affect safety. A good cell cannot compensate for a charger with
      the wrong voltage, a loose high-current terminal, or an enclosure that allows water to reach
      live parts.
    </p>

    <div class="blog-article__block">
      <h3>What thermal runaway means</h3>
      <p>
        Thermal runaway is a self-heating chain reaction inside a lithium-ion cell. It can begin
        after an internal defect, crushing, penetration, an external short circuit, excessive heat,
        severe overcharge, or another condition that damages the cell. Heat from one cell may then
        affect adjacent cells, creating smoke, flammable gas, fire, repeated venting, or delayed
        reignition.
      </p>
      <p>
        A BMS reduces risk by monitoring voltage, current, and temperature, but it cannot correct
        every mechanical defect or installation error. Therefore, buyers should evaluate both the
        battery design and the way the pack integrates with the complete vehicle.
      </p>
    </div>

    <div class="blog-article__block">
      <h3>Lead-acid batteries are not risk-free</h3>
      <p>
        Lead-acid batteries do not normally behave like lithium-ion packs during thermal runaway,
        yet they can release hydrogen while charging, cause electrical arcing, leak corrosive
        electrolyte, and deliver very high short-circuit current. Ventilation, correctly rated
        protection, insulated tools, and charger matching still matter. Your emergency plan should
        address the chemistry actually used in the fleet instead of assuming one universal response.
      </p>
    </div>

    <figure>
      <img
        :src="asset('blog-article-1.png')"
        alt="Thermal inspection of an electric tricycle battery pack"
      />
      <figcaption>
        Figure 1. Thermal inspection can reveal abnormal heating at the pack, connectors, cables, or
        charger before a vehicle returns to service.
      </figcaption>
    </figure>

    <h2>Recognize Early Warning Signs</h2>
    <p>
      Operators should not wait for flames before reporting a battery problem. Add the following
      signs to the daily inspection and teach drivers that stopping early protects the vehicle, the
      depot, and nearby people.
    </p>

    <figure>
      <img
        :src="asset('blog-article-2.png')"
        alt="Battery warning signs and immediate fleet actions"
      />
    </figure>

    <p>
      Temperature comparisons are most useful under the same load and ambient conditions. A single
      warm reading does not identify the root cause, while a repeatable hot spot often points to
      resistance, poor contact, cell imbalance, or inadequate cooling.
    </p>

    <h2>Common Causes and How to Control Them</h2>

    <div class="blog-article__block">
      <h3>Pack design and vehicle integration</h3>
      <p>
        The supplier should match the pack voltage, discharge current, peak current, connector
        rating, cable size, fuse strategy, enclosure protection, mounting method, charger profile,
        and controller settings. Ask for a wiring diagram, protection settings, connector part
        numbers, and the approved battery/charger combination for your exact vehicle configuration.
      </p>
      <p>
        Mechanical integration matters as much as electrical matching. The enclosure needs secure
        mounting, protection from cargo impact and road debris, controlled cable bend radius, strain
        relief, and a service method that does not damage seals. If the tricycle will operate in
        heavy rain, flooding, salt, dust, or extreme heat, state those conditions in the purchase
        specification.
      </p>
    </div>

    <div class="blog-article__block">
      <h3>Operating and service errors</h3>
      <p>
        Risk rises when a fleet uses an unapproved charger, bypasses a fuse or BMS function, repairs
        high-current wiring with unsuitable parts, charges a recently damaged pack, or continues
        using a battery after repeated alarms. Loose terminals can also create resistance and heat
        even when the battery cells remain healthy.
      </p>
      <p>
        Set clear authorization levels. Drivers can complete visual checks and report alarms, while
        trained technicians handle pack isolation, electrical measurements, connector replacement,
        firmware, and high-voltage or high-current work. Record every battery change so the vehicle,
        pack, charger, and service history remain traceable.
      </p>
    </div>
  </article>
</template>
