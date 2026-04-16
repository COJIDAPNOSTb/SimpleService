const React = require("react")

module.exports = {
  BrowserRouter: ({ children }) => React.createElement(React.Fragment, null, children),
  Routes: ({ children }) => React.createElement(React.Fragment, null, children),
  Route: ({ element }) => element,
  Navigate: () => null,
  Link: ({ children, to }) => React.createElement("a", { href: to }, children),
  useNavigate: () => jest.fn(),
}
