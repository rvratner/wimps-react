import Shows from './Shows';

export default function Home() {
    return (
      <section className="home">
        <hr />
          <h2><a href="https://youthriotrecords.com/shop/wimps-city-lights" rel="noreferrer" target="_blank">NEW RECORD! -- Pre Order City Lights Today!</a></h2>
          {/* <iframe title="bandcamp" style={{border: 0, width: "400px", height: "472px"}} src="https://bandcamp.com/EmbeddedPlayer/album=74740465/size=large/bgcol=ffffff/linkcol=0687f5/artwork=small/transparent=true/tracklist=true/tracks=1926878576,4169431631,1134315971,2325907449,2704855191,482252779,3403367699,417855208,4222154949,2054990215,1895153417,4263333606,3253226443/esig=b8a604a8d820098594fbadd65e21c5c1/" seamless><a href="https://thesewimps.bandcamp.com/album/city-lights">City Lights by wimps</a></iframe> */}
          {/* MOM */}
          <iframe width="560" title="MOM" height="315" src="https://www.youtube.com/embed/fZa-0SNx2pk" allowFullScreen></iframe>
          {/* <h2>Upcoming Shows</h2>
          <ul>
            <li>Bumbershoot: Saturday, Sept 2nd, @ Seattle Center</li>
          </ul>
          <h3>
            <a href="http://www.bandsintown.com/wimps/start_tracking">Notify me when wimps come to town</a>
          </h3>
            <h4 id="pastShowsBtn"><a href="/pastshows">See Past Shows</a></h4> */}
            <Shows home/>
      </section>
    );
  }
  