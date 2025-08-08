import React, { Component } from 'react'
import NewsItem from './NewsItem'

export class News extends Component {
  articles =  [
{
"source": {
"id": "wired",
"name": "Wired"
},
"author": "Mitch Moxley",
"title": "What to Know About Traveling to China for Business",
"description": "Recent developments and an escalating trade war have made travel to cities like Beijing challenging but by no means impossible.",
"url": "https://www.wired.com/story/how-to-travel-to-china/",
"urlToImage": "https://media.wired.com/photos/6890b155f5feccf463b30cd3/191:100/w_1280,c_limit/China%20Travel%20final.jpg",
"publishedAt": "2025-08-06T13:00:00Z",
"content": "Amid growing tensions and an escalating trade war between the United States and China, international business travelers may be understandably wary about traveling to the Chinese mainland. The US Depa… [+3188 chars]"
},
{
"source": {
"id": "the-verge",
"name": "The Verge"
},
"author": "Andrew Liszewski",
"title": "Sonos’ smart assistant is expanding from music to home control",
"description": "Since its launch in 2022, the capabilities of Sonos Voice Control have expanded to include setting timers and checking the weather. But by the end of this year, the smart assistant will introduce compatibility with the Philips Hue smart home platform allowing…",
"url": "https://www.theverge.com/news/719775/sonos-voice-control-smart-assistant-philips-hue",
"urlToImage": "https://platform.theverge.com/wp-content/uploads/sites/2/chorus/uploads/chorus_asset/file/24920150/DSCF2936_2.jpg?quality=90&strip=all&crop=0%2C7.2794117647059%2C100%2C78.534031413613&w=1200",
"publishedAt": "2025-08-06T14:06:01Z",
"content": "<ul><li></li><li></li><li></li></ul>\r\nSonos Voice Control compatibility with Philips Hue could be coming by the end of this year.\r\nSonos Voice Control compatibility with Philips Hue could be coming b… [+3085 chars]"
},
{
"source": {
"id": null,
"name": "MacRumors"
},
"author": "Tim Hardwick",
"title": "Apple Still Investigating Cellular MacBook as Microsoft Ships Surface 5G",
"description": "Recent reports have suggested Apple is actively considering bringing cellular connectivity to the Mac lineup as early as next year, but arch rival Microsoft isn't waiting around to find out – the company is launching its first 5G-enabled Surface laptop this m…",
"url": "https://www.macrumors.com/2025/08/06/apple-cellular-macbook-microsoft-5g-surface/",
"urlToImage": "https://images.macrumors.com/t/cRYqde-hpz99OSSyc7iezgpbhFg=/1920x/article-new/2025/08/microsoft-surface-laptop-5g.jpg",
"publishedAt": "2025-08-06T12:50:06Z",
"content": "Recent reports have suggested Apple is actively considering bringing cellular connectivity to the Mac lineup as early as next year, but arch rival Microsoft isn't waiting around to find out  the comp… [+1808 chars]"
},
{
"source": {
"id": "business-insider",
"name": "Business Insider"
},
"author": "Callie Ahlgrim",
"title": "The top song that came out the year you were born",
"description": "From Bing Crosby and Whitney Houston to Lil Nas X and Dua Lipa, here are the biggest songs from every year since 1940.",
"url": "https://www.businessinsider.com/best-songs-every-year-2017-8",
"urlToImage": "https://i.insider.com/68826d19f748d8c055f63830?width=1200&format=jpeg",
"publishedAt": "2025-08-06T13:41:34Z",
"content": "Teddy Swims, Marvin Gaye, and Dua Lipa.Frank Hoensch/Rob Verhorst/Redferns; Kevin Winter/Getty Images\r\n<ul><li>BI looked at Billboard's year-end No. 1 singles since 1940 to determine the top song fro… [+21535 chars]"
}
]
   constructor(){
    super();
    this.state={
      articles : this.articles,
      loading: false
    }
  }
  render() {
    return (
      <div className="container my-3">
        <h2>NewsMonkey - Top Headlines</h2>
         <div className="row">
       { this.state.articles.map((element)=>{
        return <div className="col-md-4" key={element.url}>
               <NewsItem  title={element.title.slice(0, 45)} description={element.description.slice(0, 88)} imageUrl={element.urlToImage} newsUrl={element.url}/>
            </div>
       })}
        </div>
      </div> 
    )
  }
}

export default News

