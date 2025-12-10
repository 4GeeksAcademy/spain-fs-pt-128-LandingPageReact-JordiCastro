import React from "react";

//include images into your bundle
import rigoImage from "../../img/rigo-baby.jpg";
import { Navbar } from "./Navbar";
import { Jumbotron } from "./Jumbotron";
import { Card } from "./Card";

//create your first component

const Home = () => {
	const cardGroup = [
		{
			title: "",
			image: "",
			buttonURL: "",
			description: ""
		},
		{
			title: "",
			image: "",
			buttonURL: "",
			description: ""
		},
		{
			title: "",
			image: "",
			buttonURL: "",
			description: ""
		}

	]


	return (
		<div>
			<Navbar />
			<div className="container">
				<Jumbotron />
				<div className="row">
					{
						cardGroup.map((item, index) => {
							return (
								<Card key={index} item={item} />
							)
						})
					}
				</div>
			</div>

		</div>
	);
};

export default Home;