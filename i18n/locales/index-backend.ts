// it work in 9.5.6 but not work in v10.1.0: useAsyncData is not defined
export default defineI18nLocale(async (locale) => {
  try {
    const { data } = await useAsyncData(`translations-${locale}`, () => {
      return $fetch(`/translations/${locale}`)
    }, {
      getCachedData(key) {
         const nuxtApp = useNuxtApp()
        return nuxtApp.payload.data[key] || nuxtApp.static.data[key]
      },
    })

    if (!data.value || Array.isArray(data.value) || typeof data.value !== 'object') {
      console.warn(`Invalid translation data for locale "${locale}":`, data.value)
      return {}
    }
    console.log('🚀 ~ messages:', data)
    return data
  }
  catch (error) {
    console.error(`Failed to load backend translations for locale "${locale}":`, error)
    return {}
  }
})

// work in v10.1.0
// export default defineI18nLocale(async (locale) => {
//   try {
//     const data  = await $fetch(`/api/translations/${locale}`)

//     console.log('🚀 ~ messages:', data)

//     if (!data || Array.isArray(data) || typeof data !== 'object') {
//       console.warn(`Invalid translation data for locale "${locale}":`, data)
//       return {}
//     }
//     console.log('🚀 ~ messages:', data)
//     return data
//   }
//   catch (error) {
//     console.error(`Failed to load backend translations for locale "${locale}":`, error)
//     return {}
//   }
// })

