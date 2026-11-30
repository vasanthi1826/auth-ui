import "../Auth.css";
export default function AuthLayout({ heading, text, image, children }) {
    return (
        <div className="page">
            <div className="card">
                <div className="left">
                    <div>
                        <h2>{heading}</h2>
                        <p>{text}</p>
                               </div>
                               <img src={image} alt="illustration" />
                </div>
                <div className="right" >
                    <div className="brand">
                        <span className="logo">E</span> E Spurt
                    </div>
                    {children}
                </div>
            </div>
        </div>
    );
}

