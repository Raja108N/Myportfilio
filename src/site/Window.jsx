// An editor window: a title bar with the file name, then whatever is in the file.
export default function Window({ file, className = "", children }) {
  return (
    <div className={`window ${className}`}>
      <p className="bar" aria-hidden="true"><i /><i /><i /><span>{file}</span></p>
      {children}
    </div>
  );
}
