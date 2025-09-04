export function ProfileComponent({
    cover,
    avatar,
    name,
    age,
    location,
}) {
    return <div className="shadow-lg rounded-lg">
        <div className="relative w-full">
            {/* {cover photo} */}
            <div>
                <img className="w-full h-40 object-cover" src={cover} alt="cover photo" />
            </div>

            {/* {avatar} */}
            <div className="absolute left-1/2 -bottom-12 transform -translate-x-1/2">
                <img className="w-30 h-30 rounded-full border-4 border-white shadow-lg" src={avatar} alt="avatar" />
            </div>
        </div>
        {/* {about} */}
        <div className="text-center mt-16">
            <div className="flex justify-center">
                <div className="font-bold pr-1">
                    {name}
                </div>
                <div className=" text-gray-400">
                    {age}
                </div>
            </div>
            <div className=" text-gray-400 text-sm">
                {location}
            </div>
        </div>
        {/* {divider} */}
        <hr class="border-gray-400 my-4"></hr>

        {/* {statistics} */}
        <div className="grid grid-cols-3">
            <div className="text-center font-bold text-lg">80K</div>
            <div className="text-center font-bold text-lg">803K</div>
            <div className="text-center font-bold text-lg">1.4K</div>
        </div>
        <div className="grid grid-cols-3 pb-4">
            <div className="text-center text-gray-400 text-sm">Followers</div>
            <div className="text-center text-gray-400 text-sm">Likes</div>
            <div className="text-center text-gray-400 text-sm">Photos</div>
        </div>
    </div >
}