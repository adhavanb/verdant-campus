import { useState, useEffect } from "react";
import { RefreshCw } from "lucide-react";

interface MathCaptchaProps {
  onVerify: (isValid: boolean) => void;
  className?: string;
}

export default function MathCaptcha({ onVerify, className = "" }: MathCaptchaProps) {
  const [num1, setNum1] = useState(0);
  const [num2, setNum2] = useState(0);
  const [operator, setOperator] = useState<"+" | "-">("+");
  const [userInput, setUserInput] = useState("");
  const [answer, setAnswer] = useState(0);

  const generateProblem = () => {
    const op = Math.random() > 0.5 ? "+" : "-";
    let n1 = Math.floor(Math.random() * 15) + 5;
    let n2 = Math.floor(Math.random() * 10) + 1;
    
    if (op === "-" && n2 > n1) {
      [n1, n2] = [n2, n1];
    }
    
    setNum1(n1);
    setNum2(n2);
    setOperator(op as any);
    setAnswer(op === "+" ? n1 + n2 : n1 - n2);
    setUserInput("");
    onVerify(false);
  };

  useEffect(() => {
    generateProblem();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setUserInput(val);
    onVerify(parseInt(val) === answer);
  };

  return (
    <div className={`space-y-2 ${className}`}>
      <label className="text-[10px] font-black text-agri-leaf uppercase tracking-widest flex items-center gap-2">
        Security Check: What is {num1} {operator} {num2}?
        <button type="button" onClick={generateProblem} className="hover:rotate-180 transition-transform duration-500">
          <RefreshCw className="w-3 h-3" />
        </button>
      </label>
      <input
        type="number"
        value={userInput}
        onChange={handleChange}
        placeholder="Enter result"
        className="w-full px-4 py-2.5 rounded-xl border border-border focus:ring-2 focus:ring-agri-leaf/10 focus:border-agri-leaf outline-none text-sm transition-all bg-white"
      />
    </div>
  );
}
