import react from "react";

function Filter({setTitleFilter, setRatingFilter}) {
    return (
    <div className="mb-3">
        <input
        type="text"
        placeholder="Title"
        className="form-control"
        onChange={(e) => setTitleFilter(e.target.value)}
        />
        <input
        type="number"
        placeholder="Rating"
        className="form-control"
        onChange={(e) => setRatingFilter(e.target.value)}
        />
    </div>
    );
}

export default Filter;

        