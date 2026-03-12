/* eslint-disable react-refresh/only-export-components */
import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useReducer,
} from "react";
import { COURSES } from "../data/courses.js";
import { INITIAL_USER } from "../data/initialUser.js";
import { loadLS, saveLS } from "../utils/storage.js";

const AppContext = createContext(null);
const LS_KEY = "rumeli_learn_tailwind_v1";

const initialState = {
  courses: COURSES,
  user: INITIAL_USER,
  search: "",
  filters: { category: "all", level: "all" },
  sort: "none", // none | price_asc | price_desc | rating_desc
  modal: { open: false, title: "", message: "" },
};

function reducer(state, action) {
  switch (action.type) {
    case "INIT_FROM_LS":
      return action.payload;

    case "SET_SEARCH":
      return { ...state, search: action.payload };

    case "SET_FILTERS":
      return { ...state, filters: { ...state.filters, ...action.payload } };

    case "SET_SORT":
      return { ...state, sort: action.payload };

    case "TOGGLE_FAVORITE": {
      const id = action.payload;
      const favorites = state.user.favorites.includes(id)
        ? state.user.favorites.filter((x) => x !== id)
        : [...state.user.favorites, id];
      return { ...state, user: { ...state.user, favorites } };
    }

    case "ENROLL_COURSE": {
      const id = action.payload;
      const already = state.user.enrolledCourses.some((x) => x.courseId === id);
      if (already) return state;

      return {
        ...state,
        user: {
          ...state.user,
          enrolledCourses: [
            ...state.user.enrolledCourses,
            { courseId: id, progress: 0 },
          ],
        },
      };
    }

    case "UNENROLL_COURSE": {
      const id = action.payload;
      const enrolledCourses = state.user.enrolledCourses.filter(
        (x) => x.courseId !== id
      );
      const completedCourses = state.user.completedCourses.filter((x) => x !== id);
      return {
        ...state,
        user: { ...state.user, enrolledCourses, completedCourses },
      };
    }

    case "UPDATE_PROGRESS": {
      const { courseId, progress } = action.payload;
      const enrolledCourses = state.user.enrolledCourses.map((c) =>
        c.courseId === courseId
          ? { ...c, progress: Math.max(0, Math.min(100, progress)) }
          : c
      );

      const completed = progress >= 100;
      const completedCourses = completed
        ? Array.from(new Set([...state.user.completedCourses, courseId]))
        : state.user.completedCourses.filter((x) => x !== courseId);

      return {
        ...state,
        user: { ...state.user, enrolledCourses, completedCourses },
      };
    }

    case "UPDATE_PROFILE":
      return { ...state, user: { ...state.user, ...action.payload } };

    case "OPEN_MODAL":
      return { ...state, modal: { open: true, ...action.payload } };

    case "CLOSE_MODAL":
      return { ...state, modal: { open: false, title: "", message: "" } };

    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    const saved = loadLS(LS_KEY);
    if (saved?.courses && saved?.user) {
      dispatch({ type: "INIT_FROM_LS", payload: saved });
    }
  }, []);

  useEffect(() => {
    saveLS(LS_KEY, state);
  }, [state]);

  const categories = useMemo(() => {
    const set = new Set(state.courses.map((c) => c.category));
    return ["all", ...Array.from(set)];
  }, [state.courses]);

  const levels = useMemo(() => {
    const set = new Set(state.courses.map((c) => c.level));
    return ["all", ...Array.from(set)];
  }, [state.courses]);

  const value = useMemo(
    () => ({ state, dispatch, categories, levels }),
    [state, categories, levels]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}
