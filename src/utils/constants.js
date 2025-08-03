const API_KEY = 'AIzaSyC5f8O-fBCh8HLkOhOdUY8mKDMZIUmPK9k'
export const YOUTUBE_URL = `https://youtube.googleapis.com/youtube/v3/videos?part=snippet%2CcontentDetails%2Cstatistics&chart=mostPopular&regionCode=IN&maxResults=50&key=` + API_KEY;

export const SEARCH_URL = "http://suggestqueries.google.com/complete/search?client=firefox&ds=yt&q="