export default async function handler(req, res) {
  const { method, query, url } = req;
  // 跨域OPTIONS预检放行
  if (method === 'OPTIONS') {
    res.status(200).end();
    return;
  }
  const axios = (await import('axios')).default;
  const base = 'https://api-m.sixyin.com';

  // 落雪/Solara 搜索接口 /api/search
  if (url.startsWith('/api/search')) {
    const { kw, page = 1 } = query;
    const data = await axios.get(`${base}/search`, { params: { key: kw, page } });
    return res.json(data.data);
  }

  // Solara 播放解析接口 /api/song/url
  if (url.startsWith('/api/song/url')) {
    const { id, quality = '320k' } = query;
    const data = await axios.get(`${base}/song/url`, { params: { id, quality } });
    return res.json(data.data);
  }

  // Solara 歌词接口 /api/lrc
  if (url.startsWith('/api/lrc')) {
    const { id } = query;
    const data = await axios.get(`${base}/lyric`, { params: { id } });
    return res.json(data.data);
  }

  // 根/api 健康页，访问显示文字，不再404
  if (url === '/api') {
    return res.json({
      status: "LX Music API Running",
      source: "Sixyin网易云音源",
      for: "Solara Player",
      endpoints: {
        search: "/api/search",
        play: "/api/song/url",
        lyric: "/api/lrc"
      }
    });
  }

  res.status(404).json({ msg: "Not Found" });
}
