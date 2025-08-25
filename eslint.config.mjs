import globals from "globals";
import pluginReact from "eslint-plugin-react";
import { defineConfig } from "eslint/config";

export default defineConfig([
  { 
    files: ["**/*.{js,mjs,cjs,jsx}"], 
    languageOptions: { 
      globals: globals.browser,
      parserOptions: {
        ecmaVersion: "latest",
        sourceType: "module",
        ecmaFeatures: {
          jsx: true
        }
      }
    } 
  },
  pluginReact.configs.flat.recommended,
  {
    rules: {
      // React 19에서는 JSX를 사용할 때 React import가 필요하지 않음
      "react/react-in-jsx-scope": "off",
      // JSX 파일에서 React import를 강제하지 않음
      "react/jsx-uses-react": "off",
      // React 19의 새로운 JSX 변환 지원
      "react/jsx-uses-vars": "error"
    }
  }
]);
