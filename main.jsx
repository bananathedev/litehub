const { HashRouter, Redirect, Switch, Route, Link } = ReactRouterDOM;

const Context = React.createContext();

const ContextProvider = ({ children }) => {
  const getStorage = (key, fallback) => {
    try {
      const stored = localStorage.getItem(key);
      return stored ? JSON.parse(stored) : fallback;
    } catch (e) {
        return fallback;
    }
  };
  const [menuActive, setMenuActive] = React.useState(
    getStorage("menuActive", window.innerWidth >= 800)
  );
  const [count, setCount] = React.useState(getStorage("count", 0));
  const [darkMode, setDarkMode] = React.useState(getStorage("darkMode", false));
  const [output, setOutput] = React.useState(getStorage("output", ""));
  const [images, setImages] = React.useState(getStorage("images", []));
  const [notes, setNotes] = React.useState(getStorage("notes", []));
  
  React.useEffect(() => {
    localStorage.setItem("menuActive", JSON.stringify(menuActive));
  }, [menuActive]);
  
  React.useEffect(() => {
    localStorage.setItem("count", JSON.stringify(count));
  }, [count]);
  
  React.useEffect(() => {
    localStorage.setItem("darkMode", JSON.stringify(darkMode));
  }, [darkMode]);
  
  React.useEffect(() => {
    localStorage.setItem("output", JSON.stringify(output));
  }, [output]);
  
  React.useEffect(() => {
    localStorage.setItem("images", JSON.stringify(images));
  }, [images]);
  
  React.useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);
  
  return (
    <Context.Provider
      value={{
        menuActive,
        setMenuActive,
        count,
        setCount,
        output,
        setOutput,
        images,
        setImages,
        notes,
        setNotes,
        darkMode,
        setDarkMode,
      }}
    >
      {children}
    </Context.Provider>
  );
};

const useStateContext = () => React.useContext(Context);

const Counter = () => {
  const {count, setCount} = useStateContext();
  
  return (
    <div className="page-body">
      <Header category="Apps" name="Counter"/>
      <div className="counter">
        <h1>{count}</h1>
        <div>
          <button onClick={() => setCount(count-1)}><svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-minus"><line x1="5" y1="12" x2="19" y2="12"></line></svg></button>
          <button onClick={() => setCount(0)}><svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-rotate-cw"><polyline points="23 4 23 10 17 10"></polyline><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"></path></svg></button>
          <button onClick={() => setCount(count+1)}><svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-plus"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg></button>
        </div>
      </div>
    </div>
  );
};

const Gallery= () => {
  const {images, setImages} = useStateContext();
  
  const uploadImage = (e) => {
    const files = Array.from(e.target.files);
    
    files.forEach((file) => {
      const fileReader = new FileReader();
      fileReader.onload = (event) => {
        const imageDataUrl = event.target.result;
        setImages((prev) => [...prev, imageDataUrl]);
      };
      fileReader.readAsDataURL(file);
    });
  };
  
  const removeImage = (index) => {
    const target = images[index]
    const filteredImages = images.filter((img) => img != target)
    setImages(filteredImages)
  }
  
  return (
    <div className="page-body">
      <Header category="Apps" name="Gallery"/>
      {images.length == 0 && <p>You haven't uploaded any images yet...</p>}
      <div className="gallery">
        <label htmlFor="image-uploader"><svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-share"><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"></path><polyline points="16 6 12 2 8 6"></polyline><line x1="12" y1="2" x2="12" y2="15"></line></svg>
        Upload an image!
        </label>
        <input type="file" name="image-uploader" id="image-uploader" onChange={(e) => uploadImage(e)} accept=".png,.jpg, .jpeg" />
        {images.length > 0 ? images.map((img, index) => (
          <div key={index}>
            <img src={img} className="image" alt="Gallery image" loading="lazy" />
            <button onClick={() => removeImage(index)}><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-x"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg></button>
          </div>))
          : <div className="no-img"><img className="image" src="assets/profiles/9.jpeg" /></div>
        }
      </div>
    </div>
  );
};

const Calculator = () => {
  const {output, setOutput} = useStateContext()
  
  const appendValue = (value) => {
    
    if (output == "error") clearOutput()
    if (output.charAt(output.length - 1 ) == "+" || output.charAt(output.length - 1 ) == "-" || output.charAt(output.length - 1 ) == "×" || output.charAt(output.length - 1 ) == "÷" || output.charAt(output.length - 1 ) == "%" || output.charAt(output.length - 1 ) == "." || output === "") {
      if (value == "+" || value == "×" || value == "÷" || value == "%" || value == "." || value == "-") {
        return
      }
    }
    setOutput(() => (output + value).slice(0, 12))
  }
  
  const calculate = () => {
    if (output == "" || output == "Error") return
    const x = output.replace("×", "*")
    let fixedValue = x.replace("÷", "/")
    if (fixedValue.charAt(fixedValue.length - 1) == "%") fixedValue = fixedValue.slice(0, fixedValue.length - 1) + "/100"
    
    try {
      const result = String(eval(fixedValue))
      if (result == "undefined" || result == "NaN") {
        return
      }
      setOutput(result.slice(0, 12))
    }
    catch (error) {
      setOutput("")
    }
  }
  
  const clearOutput = () => {
    setOutput("")
  }
  
  const del = () => {
    setOutput(output.slice(0, output.length - 1))
  }
  
  return (
    <div className="page-body">
      <Header category="Apps" name="Calculator"/>
      <div className="calculator">
        <div className="display">
          <p id="output">{output}</p>
        </div>
        <div className="buttons">
          <button onClick={() => clearOutput()} className="calculator-button" id="clear">
            C
          </button>
          <button onClick={() => appendValue('7')} className="calculator-button" id="number">
            7
          </button>
          <button onClick={() => appendValue('4')} className="calculator-button" id="number">
            4
          </button>
          <button onClick={() => appendValue('1')} className="calculator-button" id="number">
            1
          </button>
          <button onClick={() => appendValue('(. ❛ ᴗ ❛.)')} className="calculator-button" id="operator">
            ♥︎
          </button>
          <button onClick={() => appendValue('%')} className="calculator-button" id="operator">
            %
          </button>
          <button onClick={() => appendValue('8')} className="calculator-button" id="number">
            8
          </button>
          <button onClick={() => appendValue('5')} className="calculator-button" id="number">
            5
          </button>
          <button onClick={() => appendValue('2')} className="calculator-button" id="number">
            2
          </button>
          <button onClick={() => appendValue('0')} className="calculator-button" id="number">
            0
          </button>
          <button onClick={() => appendValue('÷')} className="calculator-button" id="operator">
            ÷
          </button>
          <button onClick={() => appendValue('9')} className="calculator-button" id="number">
            9
          </button>
          <button onClick={() => appendValue('6')} className="calculator-button" id="number">
            6
          </button>
          <button onClick={() => appendValue('3')} className="calculator-button" id="number">
            3
          </button>
          <button onClick={() => appendValue('.')} className="calculator-button" id="number">
            .
          </button>
          <button onClick={() => del()} className="calculator-button" id="clear">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-delete"><path d="M21 4H8l-7 8 7 8h13a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2z"></path><line x1="18" y1="9" x2="12" y2="15"></line><line x1="12" y1="9" x2="18" y2="15"></line></svg>
          </button>
          <button onClick={() => appendValue('×')} className="calculator-button" id="operator">
            ×
          </button>
          <button onClick={() => appendValue('-')} className="calculator-button" id="operator">
            -
          </button>
          <button onClick={() => appendValue('+')} className="calculator-button" id="operator">
            +
          </button>
          <button onClick={() => calculate()} className="calculator-button" id="equal">
            =
          </button>
        </div>
      </div>
    </div>
  );
};

const Notes = () => {
  const {notes, setNotes} = useStateContext()
  
  const dialog = React.useRef(null);
  
  const [titleInput, setTitleInput] = React.useState("");
  const [textInput, setTextInput] = React.useState("");
  
  const [editMode, setEditMode] = React.useState(false)
  const [noteToEdit, setNoteToEdit] = React.useState(null)
  
  const openDialog = () => {
    dialog.current.showModal();
  }

  const closeDialog = () => {
    dialog.current.close();
  }
  
  const editNote = (index) => {
    setEditMode(true)
    const note = notes[index]
    setTextInput(note.text)
    setTitleInput(note.title)
    setNoteToEdit(index)
    openDialog()
  }
  
  const removeNote = (index) => {
    setNotes(prev => [...prev.slice(0, index), ...prev.slice(index + 1)])
  }
  
  const addNote = (event, index = null) => {
    event.preventDefault()
    setTextInput(textInput.trim())
    setTitleInput(titleInput.trim())
    if (titleInput.trim() == "" || textInput.trim() == "") return
    const newNote = {
      title: titleInput,
      text: textInput
    }
    if (noteToEdit) {
      setNotes(() => [...notes.slice(0, noteToEdit), newNote, ...notes.slice(noteToEdit + 1)])
    }
    else {
      setNotes(prev => [...prev, newNote])
    }
    
    closeDialog()
    setTextInput("")
    setTitleInput("")
    setEditMode(false)
    setNoteToEdit(null)
  }
  
  return (
    <div className="page-body">
      <Header category="Apps" name="Notes"/>
      
      <dialog ref={dialog} id="noteDialog">
        <div className="dialog-header">
          <h1>{editMode ? "Edit note" : "Create note"}</h1>
          <button onClick={() => closeDialog()}>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-x"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
          </button>
        </div>
        <form onSubmit={addNote}>
          <h2>Title</h2>
          <input onChange={(e) => setTitleInput(e.target.value.slice(0,20))} value={titleInput} type="text/submit/hidden/button" name="Title" id="title" required/>
          <h2>Content</h2>
          <textarea onChange={(e) => setTextInput(e.target.value)} value={textInput} type="text/submit/hidden/button" name="Title" id="content" required></textarea>
          <button>Add note</button>
        </form>
      </dialog>
      
      <button className="add-note-btn" onClick={() => openDialog()}><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-plus"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg> Add note</button>
      <div className="note-container">
        {
          notes.length > 0 &&
            notes.map((note, index) => (
              <div key={index} className="note">
                    <div className="note-header">
                      <h1>{note.title}</h1>
                      <button onClick={() => editNote(index)}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-edit"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
                      </button>
                      <button onClick={() => removeNote(index)} id="remove">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-trash"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                      </button>
                    </div>
                    <div className="note-display">
                      <p>{note.text}</p>
                    </div>
                  </div>
            ))
        }
      </div>
    </div>
  );
};

const Settings = () => {
  const {darkMode, setDarkMode} = useStateContext()
  
  return (
    <div className="page-body">
      <Header category="Apps" name="Settings"/>
      <div className="settings">
        <h2>Theme Mode</h2>
        <div>
          <input type="radio" id="light" name="theme" value="light" className="theme-radio" checked={!darkMode} onChange={() => setDarkMode(false)}/>
          <label htmlFor="light">Light mode</label>
        </div>
        <div>
          <input type="radio" id="dark" name="theme" value="dark" className="theme-radio" checked={darkMode} onChange={() => setDarkMode(true)}/>
          <label htmlFor="dark">Dark mode</label>
        </div>
      </div>
    </div>
  )
};

const Home = () => {
  return (
    <div className="page-body home">
      <Header category="Welcome to" name="LiteHub" />
      <p className="home-p">
        LiteHub is your lightweight hub for everyday tools 
      </p>
      <p className="home-p">
        Here you’ ll find everything you need in one simple place—
        from counting numbers, checking your gallery, doing quick calculations,
        to writing down notes and ideas.
      </p>
      <p style={{fontWeight: 600}}>
        Use the sidebar to explore and get started right away!
      </p>
      <div className="about-page">
      
        <h1>Technologies used:</h1>
        <ul>
          <li>HTML, CSS, and JavaScript</li>
          <li>React for building the user interface</li>
          <li>React Router for page navigation</li>
        </ul>
      
        <p>
          The main goal of LiteHub is to serve as a playground for testing and improving my skills in React and JavaScript in general.  
          Each feature is built to explore a concept or solve a small problem using basic, clean code.
        </p>
      
        <p><strong>Want to contribute or suggest something? Contact me.</strong></p>
        <div className="contact">
          <ul>
            <li><span>Email:</span> bananathedev@email.com</li>
            <li><span>Itch.io:</span> <a href="https://ban-ana3.itch.io/">ban._.ana3</a></li>
            <li><span>Facebook:</span> <a href="https://www.facebook.com/bananaheh">Bañana Sama</a></li>
            <li><span>GitHub:</span> <a href="https://www.github.com/bananathedev">bananathedev</a></li>
          </ul>
        </div>
      </div>
    </div>
  )
}
  
const Header = (props) => {
  return (
    <div className="header">
      <h2>{props.category}</h2>
      <h1>{props.name}</h1>
    </div>
  )
}

const Sidebar = () => {
  const {setMenuActive} = useStateContext();
  const history = ReactRouterDOM.useHistory();
  const location = ReactRouterDOM.useLocation();
  
  const changePage = (path) => {
  if (location.pathname === path) return;
  
  history.push(path);
  if (window.innerWidth <= 800) setMenuActive(false);
};
  
  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-archive"><polyline points="21 8 21 21 3 21 3 8"></polyline><rect x="1" y="3" width="22" height="5"></rect><line x1="10" y1="12" x2="14" y2="12"></line></svg>
        <h1>LiteHub</h1>
        <svg onClick={() => setMenuActive(false)} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-x"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
      </div>
      <h2>HOME</h2>
      <div className={location.pathname == "/" ? "selected" : ""} onClick={() => changePage("/")}>
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-info"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>
        <p>About</p>
      </div>
      <h2>APPS</h2>
      <div className={location.pathname == "/counter" ? "selected" : ""} onClick={() => changePage("/counter")}>
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-plus-square"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="12" y1="8" x2="12" y2="16"></line><line x1="8" y1="12" x2="16" y2="12"></line></svg>
        <p>Counter</p>
      </div>
      <div className={location.pathname == "/gallery" ? "selected" : ""} onClick={() => changePage("/gallery")}>
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-image"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>
        <p>Gallery</p>
      </div>
      <div className={location.pathname == "/calculator" ? "selected" : ""} onClick={() => changePage("/calculator")}>
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-divide-square"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="8" y1="12" x2="16" y2="12"></line><line x1="12" y1="16" x2="12" y2="16"></line><line x1="12" y1="8" x2="12" y2="8"></line></svg>
        <p>Calculator</p>
      </div>
      <div className={location.pathname == "/notes" ? "selected" : ""} onClick={() => changePage("/notes")}>
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-clipboard"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"></path><rect x="8" y="2" width="8" height="4" rx="1" ry="1"></rect></svg>
        <p>Notes</p>
      </div>
      <h2>CUSTOMIZE</h2>
      <div className={location.pathname == "/settings" ? "selected" : ""} onClick={() => changePage("/settings")}>
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-settings"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>
        <p>Settings</p>
      </div>
    </div>
  );
};

const Navbar = () => {
  const {menuActive, setMenuActive} = useStateContext();
  
  return (
    <div className="navbar">
      <ul>
        <li onClick={() => setMenuActive(!menuActive)}>
          <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-menu"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
        </li>
        <li>
          
        </li>
      </ul>
    </div>
  );
};

const App = () => {
  const {menuActive, setMenuActive, darkMode} = useStateContext();
  const [windowWidth, setWindowWidth] = React.useState(window.innerWidth);

  React.useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  React.useEffect(() => {
    const body = document.body;
    const navbar = document.querySelector(".navbar ul li:first-child");
    if (windowWidth >= 600 && menuActive) {
      body.classList.add("padding-left");
      navbar.classList.add("padding-left");
    } else {
      body.classList.remove("padding-left");
      navbar.classList.remove("padding-left");
    }
    
  }, [windowWidth, menuActive]);
  
  React.useEffect(() => darkMode ? document.body.classList.add("dark") : document.body.classList.remove("dark"), [darkMode])
  
  return (
    <HashRouter>
      <div>
        {menuActive && <Sidebar />}
        <Navbar />
        
        <Switch>
          <Route path="/index.html">
            <Redirect to="/" />
          </Route>
          <Route exact path="/" component={Home} />
          <Route path="/counter" component={Counter} />
          <Route path="/gallery" component={Gallery} />
          <Route path="/calculator" component={Calculator} />
          <Route path="/notes" component={Notes} />
          <Route path="/settings" component={Settings} />
          <Route path="*">
            <Redirect to="/" />
          </Route>
        </Switch>
      </div>
    </HashRouter>
  );
};

const Main = () => {
  return (
    <ContextProvider><App /></ContextProvider>
  );
};

ReactDOM.createRoot(document.getElementById("root")).render(<Main />);