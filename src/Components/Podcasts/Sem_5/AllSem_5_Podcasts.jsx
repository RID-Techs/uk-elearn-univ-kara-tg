import { Link } from "react-router-dom";
export function Sem_5_Podcasts () {
  const podcasts = [
    {
      title: "Morpho-Phonological Analysis",
      content: "Explanation of some key concepts",
      src: "https://res.cloudinary.com/ddejfyqlw/video/upload/v1768761939/phono_sem_5_i8xe8m.aac"
    },
    {
      title: "American Novel",
      content: "Case Study : Toni Morrison's The Bluest Eye",
      src: "https://res.cloudinary.com/ddejfyqlw/video/upload/v1768762010/Toni_Morrison_Bluest_Eye_uo6dst.aac"
    },
    {
      title: "American Novel",
      content: "Case Study : Toni Morrison's The Bluest Eye (Theme of Racism and Sexism)",
      src: "https://res.cloudinary.com/ddejfyqlw/video/upload/v1768761838/Bluest_Racism_sexism_g0pncq.ogg"
    },
    {
      title: "American Novel",
      content: "Case Study : John Steinbeck's Of Mice and Men",
      src: "https://res.cloudinary.com/ddejfyqlw/video/upload/v1768762008/Of_Mice_v6kskc.aac"
    },
    {
      title: "19th Century English Novel",
      content: "Explanation of the course",
      src: "https://res.cloudinary.com/ddejfyqlw/video/upload/v1768761902/Novel_19th_English_r1oazt.aac"
    },
    {
      title: "19th Century English Novel",
      content: "Case Study : Mary Shelly's Frankenstein",
      src: "https://res.cloudinary.com/ddejfyqlw/video/upload/v1768761898/Frankenstein_mzlt9t.aac"
    },
    {
      title: "19th Century English Novel",
      content: "Case Study : Mary Shelly's Frankenstein (Themes)",
      src: "https://res.cloudinary.com/ddejfyqlw/video/upload/v1768761873/Frankenstein_themes_hukumx.aac"
    },
    {
      title: "19th Century English Novel",
      content: "Case Study : Charles Dickens' Hard Times",
      src: "https://res.cloudinary.com/ddejfyqlw/video/upload/v1768761972/Hard_Times_sob1oi.aac"
    },
    {
      title: "Discourse Analysis",
      content: "Explanation of the course",
      src: "https://res.cloudinary.com/ddejfyqlw/video/upload/v1768762032/Discourse_analysis_qfmyv2.aac"
    },
    {
      title: "Discourse Analysis",
      content: "Explanation of the course (Grammar in Communication)",
      src: "https://res.cloudinary.com/ddejfyqlw/video/upload/v1768761956/Grammar_In_Communication_udyufm.aac"
    },
    {
      title: "Littérature et Culture",
      content: "Explanation of the course",
      src: "https://res.cloudinary.com/ddejfyqlw/video/upload/v1768761862/Literature_Culture_nseehf.aac"
    },
    {
      title: "Littérature et Culture",
      content: "Case Study : Chimamanda Ngozi Adichie's Purple Hibiscus",
      src: "https://res.cloudinary.com/ddejfyqlw/video/upload/v1768762000/Purple_Hibscus_axvutk.aac"
    },
    {
      title: "Littérature et Culture",
      content: "Case Study : Chimamanda Ngozi Adichie's Purple Hibiscus (Theme of Culture)",
      src: "https://res.cloudinary.com/ddejfyqlw/video/upload/v1768761839/Culture_in_Hibiscus_qs4iqp.ogg"
    },
    {
      title: "Littérature et Culture",
      content: "Case Study : Chinua Achebe's Things Fall Apart",
      src: "https://res.cloudinary.com/ddejfyqlw/video/upload/v1768761986/Things_Apart_vf6e7g.aac"
    },
    {
      title: "Roman Post-Colonial Africain",
      content: "Case Study : Zeleza's Smouldering Charcoal",
      src: "https://res.cloudinary.com/ddejfyqlw/video/upload/v1768761921/Smouldering_Charcoal_omah89.ogg"
    },
    {
      title: "Roman Post-Colonial Africain",
      content: "Case Study : Chinwe OKOLI's A Daunting Odyssey",
      src: "https://res.cloudinary.com/ddejfyqlw/video/upload/v1768761841/Daunting_Odyssey_ugc3w7.ogg"
    },
    {
      title: "Roman Post-Colonial Africain",
      content: "Case Study : Chinwe OKOLI's A Daunting Odyssey (Ijem seen as a messiah)",
      src: "https://res.cloudinary.com/ddejfyqlw/video/upload/v1768761844/Ijem_Messiah_ezpbyq.ogg"
    },
  ];

  const getMemberStatus = localStorage.getItem("isSignedIn");
  const isMember = getMemberStatus === "true";
  return (
        <>
                  <div className="modal" id="logInMember" tabIndex="-1">
      <div className="modal-dialog">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title text-primary-emphasis fw-bold">UK-Elearn Member</h5>
            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
          </div>
          <div className="modal-body">
            <p>Want to get access ? Alright, <strong>register</strong> to enjoy all the <strong>Resources</strong>, available exclusively to <strong>UK-Elearn members</strong>, and therefore assess your learning progress and continue improving.</p>
          </div>
          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Close</button>
            <Link to={"/signin"}>
            <button type="button" className="btn btn-primary fw-bold fst-italic" data-bs-dismiss="modal">Sign in <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M9 8v-2a2 2 0 0 1 2 -2h7a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-7a2 2 0 0 1 -2 -2v-2" />
      <path d="M3 12h13l-3 -3" />
      <path d="M13 15l3 -3" />
    </svg> </button>
            </Link>
          </div>
        </div>
      </div>
    </div>

        <div className="cours-podcasts-holder">
      {podcasts.map((item, index) => (
        <div key={index} className="cours-podcast">
        <div className="cours-podcast-header">
          <p><span className="podcast-underliner">Podcast</span> : {item.title}</p>
        </div>
        <div className="cours-podcast-body">
          <p>Content : {item.content}</p>
          {
              isMember ? (
          <audio controls crossOrigin="anonymous" preload="metadata">
            <source src={item.src} type="audio/aac" />
          </audio>
                
              ) : (
              <div className="podcast-not-allowed">
                <p data-bs-toggle="modal" data-bs-target="#logInMember"> <span>▸</span> <span> Play 🧩🎙️</span></p>
              </div>
              )
            }
        </div>
    </div>
))}
  </div>
        </>
  )
}