const users = [
  {
    id: 1,
    name: "Alice",
    videos: [
      { title: "Intro", size: 80, tags: ["tutorial", "beginner"] },
      { title: "Advanced Tips", size: 120, tags: ["tutorial", "advanced"] }
    ]
  },
  {
    id: 2,
    name: "Bob",
    videos: [
      { title: "Travel Vlog", size: 200, tags: ["travel", "vlog"] },
      { title: "Food Tour", size: 150, tags: ["food", "travel"] }
    ]
  }
];

// Task:
// Write a function analyzeVideos(users) that returns a single object:
// Total storage used across all users in MB.


// A flat array of unique tags used in all videos.


// A mapping of each user → total size of their videos.

// {
//   totalSize: 550,
//   uniqueTags: ["tutorial", "beginner", "advanced", .......],
//   userStorage: {
//     Alice: 200,
//     Bob: 350
//   }
// }

const analyzeVideos = (users) => {
    const totalSize = users.reduce((acc, curr) => {
        acc = acc + curr.videos.reduce((acc, curr) => curr.size + acc, 0)

        return acc
    }, 0)

    const uniqueTags = users.reduce((acc, curr) => {
        const userTags = curr.videos.reduce((acc, curr) => {
            for(let i =0; i < curr.tags.length; i++) {
                if(!acc.includes(curr.tags[i])) {
                    acc = [...acc, curr.tags[i]]
                }
            }

            return acc
        }, [])

        acc = [...acc, ...userTags]

        return acc
    }, [])

    const userStorage = users.reduce((acc, curr) => {
        acc[curr.name] = (acc[curr.name] || 0) + curr.videos.reduce((acc, curr) => curr.size + acc , 0)

        return acc
    }, {})

    return {totalSize, uniqueTags, userStorage}
}

console.log(analyzeVideos(users))

