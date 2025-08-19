const parent = React.createElement("div", { id: "parent" },
    [
        React.createElement("div", { id: "child1" }, [
            React.createElement("h1", { id: "child1-h1" }, "I am from child1 H1"),
            React.createElement("h2", { id: "child1-h2" }, "I am from child1 H2")
        ]),
        React.createElement("div", { id: "child2" }, [
            React.createElement("h1", { id: "child2-h1" }, "I am from child2 H1"),
            React.createElement("h2", { id: "child2-h2" }, "I am from child2 H2")
        ])
    ]
);

const root = ReactDOM.createRoot(document.getElementById("sample"));
root.render(parent);
