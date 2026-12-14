import { Link } from "react-router-dom";
export function Sem_3_Podcasts () {
  const podcasts = [
    {
      title: "Morphology & Syntax",
      content: "Explanation of key concepts",
      src: "https://res.cloudinary.com/ddejfyqlw/video/upload/v1768761729/Morphology_foti4p.aac"
    },
    {
      title: "American Novel",
      content: "Explanation of the course",
      src: "https://res.cloudinary.com/ddejfyqlw/video/upload/v1768761682/American_Novel_zdlyub.aac"
    },
    {
      title: "American Novel",
      content: "Case Study : Harriet Beecher Stowe's Uncle Tom's Cabin",
      src: "https://res.cloudinary.com/ddejfyqlw/video/upload/v1768761740/Uncle_Tom_ofdrgw.aac"
    },
    {
      title: "American Novel",
      content: "Case Study : Mark Twain's The Adventures of Huckleberry Finn",
      src: "https://res.cloudinary.com/ddejfyqlw/video/upload/v1768761736/Huckleberry_Finn_l6et5r.aac"
    },
    {
      title: "American Novel",
      content: "Case Study : Colson Whitehead's The Underground Railroad",
      src: "https://res.cloudinary.com/ddejfyqlw/video/upload/v1768761690/Railroad_pba2vu.aac"
    },
    {
      title: "American Novel",
      content: "Case Study : Noviolet Bulawayo's We Need New Names",
      src: "https://res.cloudinary.com/ddejfyqlw/video/upload/v1768761675/NewNames_srdfua.aac"
    },
    {
      title: "18th Century English Novel",
      content: "Explanation of the course",
      src: "https://res.cloudinary.com/ddejfyqlw/video/upload/v1768761708/English_18_Novel_bxayht.aac"
    },
    {
      title: "African Drama",
      content: "Explanation of the course",
      src: "https://res.cloudinary.com/ddejfyqlw/video/upload/v1768761650/African_drama_ughbj7.aac"
    },
    {
      title: "African Drama",
      content: "Case Study : Wole Soyinka's The Lion and the Jewel",
      src: "https://res.cloudinary.com/ddejfyqlw/video/upload/v1768761723/The_Lion_and_Jewel_hd1h64.aac"
    },
    {
      title: "African Novel",
      content: "Case Study : Kaine Agary's Yellow Yellow",
      src: "https://res.cloudinary.com/ddejfyqlw/video/upload/v1768761712/Yellow_Yellow_hcfflz.ogg"
    },
    {
      title: "African Novel",
      content: "Case Study : Kaine Agary's Yellow Yellow (Characterization)",
      src: "https://res.cloudinary.com/ddejfyqlw/video/upload/v1768761692/Yellow_Characterization_su7mzl.ogg"
    },
    {
      title: "African Novel",
      content: "Case Study : Kaine Agary's Yellow Yellow (Secondary Characters)",
      src: "https://res.cloudinary.com/ddejfyqlw/video/upload/v1768761698/Yellow_Secondary_fr2p8v.ogg"
    },
    {
      title: "African Novel",
      content: "Case Study : Kaine Agary's Yellow Yellow (Themes)",
      src: "https://res.cloudinary.com/ddejfyqlw/video/upload/v1768761702/Yellow_Themes_gc34wk.ogg"
    },
    {
      title: "African Novel",
      content: "Case Study : Kaine Agary's Yellow Yellow (French Version)",
      src: "https://res.cloudinary.com/ddejfyqlw/video/upload/v1768761696/Yellow_French_iwdfgg.ogg"
    }
  ]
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