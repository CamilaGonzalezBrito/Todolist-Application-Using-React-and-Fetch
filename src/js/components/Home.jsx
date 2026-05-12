import React, {useState, useEffect} from "react";



//create your first component
const Home = () => {

	const[tarea, setTarea] = useState("");
	const[lista, setLista] = useState([]);


	
	const getTodos = () => {
		fetch("https://playground.4geeks.com/todo/users/camigonzabri")
			.then((response) => response.json())
			.then((data) => {
				setLista(data.todos);
			})
			.catch((error) => console.log(error));
	};
	const addTodo = () => {
		const nuevaTarea = {
			label: tarea,
			is_done: false
		};

		fetch("https://playground.4geeks.com/todo/todos/camigonzabri", {
			method: "POST",
			body: JSON.stringify(nuevaTarea),
			headers: {
				"Content-Type": "application/json"
			}
		})
			.then((response) => response.json())
			.then((data) => {
				console.log(data);
				getTodos();
				setTarea("");
			})
			.catch((error) => console.log(error));
	};
	const deleteTodo = (id) => {
		fetch(`https://playground.4geeks.com/todo/todos/${id}`, {
			method: "DELETE"
		})
			.then(() => {
				getTodos();
			})
			.catch((error) => console.log(error));
	};
	useEffect(() => {
		getTodos();
	}, []);

	return (
		<div className="container d-flex justify-content-center mt-5">
			<div className="card shadow p-4 w-50">
				<h1 className="text-center mb-4">To do List</h1>

				<ul className="list-group">
					<li className="list-group-item">
						<input
							className="form-control border-0"
							type="text"
							value={tarea}
							onChange={(e) => setTarea(e.target.value)}
							onKeyDown={(e) => {
								if (e.key === "Enter" && tarea.trim() !== "") {
									addTodo();
								}
							}}
							placeholder="What do you need to do?"
						/>
					</li>

					{lista.map((item) => {
						return (
							<li
								key={item.id}
								className="list-group-item d-flex justify-content-between align-items-center"
							>
								<span>{item.label}</span>

								<button
									className="btn btn-sm btn-outline-danger"
									onClick={() => deleteTodo(item.id)}
								>
									×
								</button>
							</li>
						);
					})}
				</ul>

				<p className="text-muted mt-3 mb-0">
					{lista.length} tareas pendientes
				</p>
			</div>
		</div>
	);
};

export default Home;