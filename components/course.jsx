function course(props)
{
    return(
        <div className="course">
            <h3>{props.title}</h3>
            <p>{props.desc}</p>
        </div>
    );
}

export default course;