function getManifest() {
  return JSON.stringify({
    id: "phimmoichill",
    name: "PhimMoiChill",
    version: "1.0",
    type: "MOVIE",
    description: "Xem phim từ PhimMoiChill"
  });
}

function getUrlList(slug, filtersJson) {
  var filters = JSON.parse(filtersJson || "{}");
  var page = filters.page || 1;

  return "https://phimmoichill.you/wp-json/wp/v2/posts?page=" + page;
}

function parseListResponse(html) {
  try {
    var data = JSON.parse(html);

    var movies = data.map(function(item) {
      return {
        id: item.slug,
        title: item.title.rendered,
        posterUrl: item.jetpack_featured_media_url || ""
      };
    });

    return JSON.stringify({
      items: movies
    });

  } catch (e) {
    return JSON.stringify({
      items: []
    });
  }
}
