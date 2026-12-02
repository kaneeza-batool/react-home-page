import ButtonShowcase from "../components/ButtonShowcase.jsx";
import KeyExperiment from "../components/KeyExperiment.jsx";
import BrokenCounter from "../components/BrokenCounter.jsx";
import Counter from "../components/Counter.jsx";
import SearchBox from "../components/SearchBox.jsx";
import SignupForm from "../components/SignupForm.jsx";
import FrozenInput from "../components/FrozenInput.jsx";
import TodoApp from "../components/TodoApp.jsx";
import MultiStepForm from "../components/MultiStepForm.jsx";
import State from "../components/State.jsx";
import DeleteUsers from "../components/week16/DeleteUsers.jsx";
import FavoriteUsers from "../components/week16/FavoriteUsers.jsx";
import UserDetails from "../components/week16/UserDetails.jsx";
import TitleCounter from "../components/week16/TitleCounter.jsx";
import CartSummary from "../components/week16/CartSummary.jsx";
import UserList from "../components/week16/UserList.jsx";
import MovieSearch from "../components/week16/MovieSearch.jsx";

export const weeks = [
  {
    number: 14,
    title: "Props, children & keys",
    summary: "Reusable components configured with props, and why list keys matter.",
  },
  {
    number: 15,
    title: "useState & events",
    summary: "State that updates the UI, controlled inputs, forms and lifting state.",
  },
  {
    number: 16,
    title: "useEffect & data fetching",
    summary: "Side effects, cleanup, and API data with loading, error and empty states.",
  },
];

export const labs = [
  // Week 14
  { slug: "reusable-button", week: 14, title: "Reusable Button", summary: "One component, many looks: variant, size, icon and disabled props.", Component: ButtonShowcase },
  { slug: "key-experiment", week: 14, title: "Key experiment", summary: "key = index vs key = id when an item is added to the top of a list.", Component: KeyExperiment },

  // Week 15
  { slug: "broken-counter", week: 15, title: "Warm-up: broken counter", summary: "A plain let variable changes, but React never re-renders.", Component: BrokenCounter },
  { slug: "counter", week: 15, title: "Counter with useState", summary: "State snapshots and the updater form of setState.", Component: Counter },
  { slug: "search-box", week: 15, title: "Controlled search box", summary: "An input whose value lives in state.", Component: SearchBox },
  { slug: "signup", week: 15, title: "Sign-up form", summary: "One change handler for every field, with validation.", Component: SignupForm },
  { slug: "frozen-input", week: 15, title: "Input without onChange", summary: "What happens when a controlled input never updates its state.", Component: FrozenInput },
  { slug: "todo", week: 15, title: "To-do list", summary: "Add, toggle, delete and filter without mutating state.", Component: TodoApp },
  { slug: "multi-step-form", week: 15, title: "Multi-step registration", summary: "State lifted to a parent and shared by three step components.", Component: MultiStepForm },

  // Week 16
  { slug: "names-list", week: 16, title: "Names list", summary: "Add, delete and search names held in state.", Component: State },
  { slug: "delete-users", week: 16, title: "Activity 1: Delete button", summary: "Users loaded from an API, removed with filter().", Component: DeleteUsers },
  { slug: "favorite-users", week: 16, title: "Activity 2: Favorite toggle", summary: "Extra state on top of fetched data.", Component: FavoriteUsers },
  { slug: "user-details", week: 16, title: "Activity 3: User details", summary: "Re-fetch when the selected id changes, with cleanup.", Component: UserDetails },
  { slug: "title-effect", week: 16, title: "Activity A: Title effect", summary: "Sync document.title with state using [n].", Component: TitleCounter },
  { slug: "derived-total", week: 16, title: "Activity B: Derived total", summary: "Totals calculated during render instead of in an effect.", Component: CartSummary },
  { slug: "user-search", week: 16, title: "Activity C: User list search", summary: "Loading, error, empty and list states plus a search box.", Component: UserList },
  { slug: "movie-search", week: 16, title: "Homework: Movie search", summary: "A debounced search against a public API.", Component: MovieSearch },
];
