{/* <button className="btn btn-hover bg-warning text-white d-flex align-items-center gap-2">
              <MdEmail /> Get a Quote
            </button>

            import React from 'react'; */}

export default function Button({ text, onClick, type = "button", className = "", icon=null }) {
  return (
    <button 
      type={type} 
      onClick={onClick} 
      className={`btn btn-hover bg-warning text-white gap-2 ${className}`}
    >
        {icon && <span className="icon-class me-2">{icon}</span>}

      {text}
    </button>
  );
}
