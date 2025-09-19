<template>
  <v-breadcrumbs
    v-if="breadcrumbs.length > 0"
    :items="breadcrumbs"
    class="breadcrumbs-nav"
    divider=">"
  >
    <template v-slot:item="{ item }">
      <v-breadcrumbs-item
        :to="item.to"
        :disabled="item.disabled"
        :exact="true"
      >
        {{ item.text }}
      </v-breadcrumbs-item>
    </template>
  </v-breadcrumbs>
</template>

<script>
import { mapGetters } from 'vuex'

export default {
  name: 'BreadcrumbsNav',
  computed: {
    ...mapGetters({
      breadcrumbs: 'breadcrumbs/breadcrumbs'
    })
  }
}
</script>

<style scoped>
.breadcrumbs-nav {
  padding: 10px 0;
  background-color: transparent;
}

/* Customize breadcrumb colors and font */
:deep(.v-breadcrumbs-item--disabled) {
  color: #b17d4a !important;
}

:deep(.v-breadcrumbs-item) {
  color: #3c613e;
}

:deep(.v-breadcrumbs-divider) {
  color: #666;
}
</style>