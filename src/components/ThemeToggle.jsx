import { useEffect, useState } from "react";

const ThemeToggle = () => {
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") || "light";
    setTheme(savedTheme);
    document.documentElement.setAttribute("data-theme", savedTheme);
  }, []);

  const toggleTheme = (e) => {
    const newTheme = e.target.checked ? "dark" : "light";
    setTheme(newTheme);
    document.documentElement.setAttribute("data-theme", newTheme);
    localStorage.setItem("theme", newTheme);
  };

  return (
    <label className="flex items-center gap-2 cursor-pointer text-sm">
      <span>{theme === "dark" ? "Dark" : "Light"} Mode</span>
      <input
        type="checkbox"
        className="toggle"
        checked={theme === "dark"}
        onChange={toggleTheme}
      />
    </label>
  );
};

export default ThemeToggle;
