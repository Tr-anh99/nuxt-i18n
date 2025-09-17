const translate = {
  'vi': {
    'language': 'ngôn ngữ'
  },
  'en': {
    'language': 'language'
  }
}

export default eventHandler(async (event) => {
  const slug = getRouterParam(event, 'slug') as string
  console.log("🚀 ~ slug:", slug)
  return translate[slug]
})
