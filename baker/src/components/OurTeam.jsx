function OurTeam() {
  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">Meet Our Team</h2>
      <p className="text-center">
        Our experienced chefs and staff ensure top-quality bakery products
        every day.
      </p>
      <div className="row g-4">

        {/* Team Member 1 */}
        <div className="col-md-4">
            <div className="card text-center shadow-sm p-3">
                <img 
                    src="https://randomuser.me/api/portraits/women/44.jpg"
                    className="rounded-circle mx-auto"
                    width="120"
                    alt="team"
                />
                <div className="card-body">
                    <h5 className="card-title">Riva Sharma</h5>
                    <p className="text-muted">Founder & CEO</p>
                    <p>
                        Leading the company with innovation and strategic vision.
                    </p>
                </div>
            </div>
        </div>

        {/* Team Member 2 */}
        <div className="col-md-4">
            <div className="card text-center shadow-sm p-3">
                <img 
                    src="https://randomuser.me/api/portraits/men/32.jpg"
                    className="rounded-circle mx-auto"
                    width="120"
                    alt="team"
                />
                <div className="card-body">
                    <h5 className="card-title">Rahul Verma</h5>
                    <p className="text-muted">Technical Head</p>
                    <p>
                        Ensuring smooth technical operations and development.
                    </p>
                </div>
            </div>
        </div>

        {/* Team Member 3 */}
        <div className="col-md-4">
            <div className="card text-center shadow-sm p-3">
                <img 
                    src="https://randomuser.me/api/portraits/women/68.jpg"
                    className="rounded-circle mx-auto"
                    width="120"
                    alt="team"
                />
                <div className="card-body">
                    <h5 className="card-title">Alina Gupta</h5>
                    <p className="text-muted">Marketing Manager</p>
                    <p>
                        Creating strategies to connect with customers effectively.
                    </p>
                </div>
            </div>
        </div>

    </div>
    {/* Our Chefs Section */}
<div className="mt-5">
    <div className="text-center mb-4">
        <h2 className="text-success">Our Expert Chefs</h2>
        <p className="text-muted">
            Passionate culinary experts crafting delicious experiences.
        </p>
    </div>

    <div className="row g-4">

        {/* Chef 1 */}
        <div className="col-md-4">
            <div className="card text-center shadow-sm p-3">
                <img
                    src="https://randomuser.me/api/portraits/men/75.jpg"
                    className="rounded-circle mx-auto"
                    width="120"
                    alt="chef"
                />
                <div className="card-body">
                    <h5 className="card-title">Chef Arjun Mehta</h5>
                    <p className="text-muted">Head Chef</p>
                    <p>
                        Specialist in multi-cuisine dishes with 12+ years of experience.
                    </p>
                </div>
            </div>
        </div>

        {/* Chef 2 */}
        <div className="col-md-4">
            <div className="card text-center shadow-sm p-3">
                <img
                    src="https://randomuser.me/api/portraits/women/65.jpg"
                    className="rounded-circle mx-auto"
                    width="120"
                    alt="chef"
                />
                <div className="card-body">
                    <h5 className="card-title">Chef Priya Kapoor</h5>
                    <p className="text-muted">Pastry Specialist</p>
                    <p>
                        Expert in baking and desserts, creating delightful sweet treats.
                    </p>
                </div>
            </div>
        </div>

        {/* Chef 3 */}
        <div className="col-md-4">
            <div className="card text-center shadow-sm p-3">
                <img
    src="https://randomuser.me/api/portraits/men/33.jpg"
    className="rounded-circle mx-auto"
    width="120"
    alt="chef"
/>
                <div className="card-body">
                    <h5 className="card-title">Chef Rohan Singh</h5>
                    <p className="text-muted"> Authentic Bakery Expert</p>
                    <p>
                        Known for authentic flavors and traditional recipes from all around the world.
                    </p>
                </div>
            </div>
        </div>

    </div>
</div>
    </div>
  );
}

export default OurTeam;