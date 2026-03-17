import Course from "./course";

function courseList()
{
    return(
        <div>

            <Course title="Python" desc="Learn Python basics" />
            <Course title="JavaScript" desc="Learn JS fundamentals" />
            <Course title="Django" desc="Build web apps using Django" />

        </div>
    );
}

export default courseList;