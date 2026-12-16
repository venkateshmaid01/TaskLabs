
//  ..................................................  Queue  ..................................................

function Queue() {
    return {
        size: allJobs.length,
        que: new Array(allJobs.length),
        rear: 0,
        front: 0,
        count: 0,

        isEmpty() {
            return this.count === 0;
        },

        enque(Jid) {
            if (this.count === this.size) {
                throw new Error("Queue is full");
            }

            this.que[this.rear] = Jid;
            this.rear = (this.rear + 1) % this.size;
            this.count++;
        },

        deque() {
            if (this.isEmpty()) {
                throw new Error("Queue is empty");
            }

            const jdone = this.que[this.front];
            this.front = (this.front + 1) % this.size;
            this.count--;
            return jdone;
        }
    };
}
//  .................................................. Graph ..................................................

function Graph() {
    return {
        adjlist: new Array(allJobs.length).fill(null),
        inDig: new Array(allJobs.length).fill(0),
        Jtotal: allJobs.length,

        AddDependencies(deps, prer) {
            let current = this.adjlist[prer]

            while (current !== null) {
                if (current.depid === deps) {
                    return false
                }

                current = current.next
            }

            let newNode = { depid: deps, next: this.adjlist[prer] }
            this.adjlist[prer] = newNode
            this.inDig[deps]++
            return true
        },

        //_______ Topological Sort ( Kahn's Algorithm ) _______
        topoSort() {
            const size = this.Jtotal
            const Q = Queue()
            let ordIndex = 0
            const order = []

            const tempDig = new Array(size)
            for (let n = 0; n < size; n++) {
                tempDig[n] = this.inDig[n]
            }

            for (let i = 0; i < size; i++) {
                if (tempDig[i] === 0) {
                    Q.enque(i)
                }
            }

            let processed = 0

            while (!Q.isEmpty()) {
                const current = Q.deque()
                order[ordIndex] = current
                ordIndex++
                processed += 1

                let temp = this.adjlist[current]
                while (temp != null) {
                    const dep = temp.depid
                    tempDig[dep]--

                    if (tempDig[dep] === 0) {
                        Q.enque(dep)
                    }

                    temp = temp.next
                }
            }
            if (processed !== size) {
                return { isValid: false, FOrder: [] }
            }
            else {
                return { isValid: true, FOrder: order }
            }
        }
    }
}

// ----------------------------------------- DOM ----------------------------------------- 

const page1 = document.getElementById('p1')
const page2 = document.getElementById('p2')
const page3 = document.getElementById('p3')
const page4 = document.getElementById('p4')

const btn1 = document.getElementById("btn1")
const btn2 = document.getElementById("btn2")
const btn3 = document.getElementById("btn3")
const btn4 = document.getElementById("btn4")
const btn5 = document.getElementById("btn5")
const btn6 = document.getElementById("btn6")
const btn7 = document.getElementById("btn7")
const btn8 = document.getElementById("btn8")

const buttons = [btn1, btn2, btn3, btn4, btn5, btn6, btn7, btn8]
const pages = [page1, page2, page3, page4]
let currentPg = page1

buttons.forEach(Element => {
    Element.addEventListener('click', () => {
        let next = Number(Element.dataset.next) - 1
        let nextPg = pages[next]
        switchPage(currentPg, nextPg)
    })
})

function switchPage(current, next) {
    current.style.display = "none"
    next.style.display = "block"
    currentPg = next
}

function resetOP() {
    isFlowGen = false
    Ready.value = "No Ready Jobs"
    OutPut.innerHTML = `
        <span class="symb">!</span>
        <p>No execution order Generated</p>
       `
}

const addj = document.getElementById("adjBtn")
const addDep = document.getElementById("depBtn")
const genFlow = document.getElementById("genFlow")

const inputJ = document.getElementById("jname")
const inputpre = document.getElementById("Job")
const inputdep = document.getElementById("Dep")

const dispJob = document.getElementById("jlist")
const dispDeps = document.getElementById("deplist")
const slide = document.querySelectorAll(".slide")
const OutPut = document.getElementById("output")

const clearj = document.getElementById("clr1")
const cleardep = document.getElementById("clr2")

const Tjobs = document.getElementById("Tjob")
const Tdeps = document.getElementById("Tdep")
const Ready = document.getElementById("rdy")
const Last = document.getElementById("Ladd")

let allJobs = []
let allDeps = []
let Job
let prereq
let depend
let g = null
let isFlowGen = false

addj.addEventListener('click', () => {
    Job = inputJ.value.trim()
    if (Job == "") {
        alert("Enter Job name")
        return
    }
    let flag = false
    allJobs.forEach(MyJ => {
        if (MyJ.toLowerCase() === Job.toLowerCase()) {
            flag = true
            return
        }
    })
    if (flag) {
        alert("Job name already exist")
        return
    }
    else {
        let li = document.createElement('li')
        li.innerHTML = `<p>${Job}</p>
        <button class="delete-job" data-index="${allJobs.length}">
        Del
        </button>`
        dispJob.appendChild(li)
        allJobs.push(Job)
        inputJ.value = ""
        console.log(allJobs)
        Tjobs.value = allJobs.length
        Last.value = Job
        if (isFlowGen) {
            resetOP()
        }
    }
})

dispJob.addEventListener('click', (e) => {
    if (e.target.classList.contains('delete-job')) {
        let key = Number(e.target.dataset.index)
        allJobs.splice(key, 1)
        e.target.parentElement.remove()
        for (let i = allDeps.length - 1; i >= 0; i--) {
            if (allDeps[i][0] === key || allDeps[i][1] === key) {
                allDeps.splice(i, 1)
                dispDeps.children[i].remove()
            }
        }
        allDeps = allDeps.map(([a, b]) => [
            a > key ? a - 1 : a,
            b > key ? b - 1 : b
        ])
        dispDeps.querySelectorAll('.delete-dep').forEach((btn, index) => {
            btn.dataset.j1 = allDeps[index][0]
            btn.dataset.j2 = allDeps[index][1]
        })
        document.querySelectorAll('.delete-job').forEach((btn, index) => {
            btn.dataset.index = index
        })
        Tjobs.value = allJobs.length
        Tdeps.value = allDeps.length
        if (allJobs.length > 0) {
            Last.value = allJobs[allJobs.length - 1]
        }
        else {
            Last.value = "No Jobs added"
        }
        inputpre.value = ""
        inputdep.value = ""
        resetOP()
        console.log("Jobs:", allJobs)
        console.log("Dependencies:", allDeps)
    }
})

clearj.addEventListener('click', () => {
    allJobs = []
    allDeps = []
    dispJob.innerHTML = ""
    dispDeps.innerHTML = ""
    Tjobs.value = 0
    Tdeps.value = 0
    Last.value = "No Jobs added"
    Ready.value = "No Ready Jobs"
    OutPut.innerHTML = `
            <span class="symb">!</span>
                <p>No execution order Generated</p>
        `
    inputpre.value = ""
    inputdep.value = ""
    isFlowGen = false
})


const inps = [inputpre, inputdep]
inps.forEach(input => {
    input.addEventListener('click', () => {
        let box = input.nextElementSibling
        slide.forEach(sld => {
            if (sld !== box) {
                sld.classList.remove("slideShow")
            }
        })
        box.classList.toggle("slideShow")
        box.innerText = ""
        let li1 = document.createElement('p')
        li1.innerText = "Select"
        box.appendChild(li1)
        li1.addEventListener('click', () => {
            input.value = ""
            box.classList.remove("slideShow")
        })
        allJobs.forEach(job => {
            let li = document.createElement('p')
            li.innerText = job
            box.appendChild(li)
            li.addEventListener('click', () => {
                input.value = job
                box.classList.remove("slideShow")
            })
        })
    })
})

window.addEventListener('click', (e) => {
    if (e.target == inputdep || e.target == inputpre) {
        return
    }
    slide.forEach(box => {
        box.classList.remove("slideShow")
    })
})

addDep.addEventListener('click', () => {
    prereq = inputpre.value
    depend = inputdep.value
    if (prereq === "" || depend === "") {
        if (prereq === "" && depend === "") {
            alert("Select prerequisite & Dependent job")
        }
        else if (prereq === "") {
            alert("Select prerequisite job")
        }
        else if (depend === "") {
            alert("Select Dependent job")
        }
        return
    }
    if (prereq === depend) {
        alert("A job cannot depend on itself")
        return
    }
    const j1 = allJobs.indexOf(prereq)
    const j2 = allJobs.indexOf(depend)
    if (j1 === -1 || j2 === -1) {
        alert("Invalid job selection")
        return
    }
    let flag = false
    allDeps.forEach(dp => {
        if (dp[0] === j1 && dp[1] === j2) {
            alert("Dependency already exist")
            flag = true
            return
        }
        else if (dp[1] === j1 && dp[0] === j2) {
            alert("Inverse Dependency already exist")
            flag = true
            return
        }
    })
    if (flag) return

    allDeps.push([j1, j2])
    let li = document.createElement('li')
    li.innerHTML = `<p>${prereq}  →   ${depend}</p>
        <button class="delete-dep" data-j1="${j1}" data-j2="${j2}">
        Del
        </button>`
    dispDeps.appendChild(li)
    console.log(allDeps)
    Tdeps.value = allDeps.length
    inputpre.value = ""
    inputdep.value = ""
    if (isFlowGen) {
        resetOP()
    }
})

dispDeps.addEventListener('click', (e) => {
    if (e.target.classList.contains('delete-dep')) {
        let key1 = Number(e.target.dataset.j1)
        let key2 = Number(e.target.dataset.j2)
        let index = allDeps.findIndex(pair =>
            pair[0] === key1 && pair[1] === key2
        )
        if (index !== -1) {
            allDeps.splice(index, 1)
            e.target.parentElement.remove()
        }
        e.target.parentElement.remove()
        Tdeps.value = allDeps.length
        resetOP()
    }
})

cleardep.addEventListener('click', () => {
    allDeps = []
    dispDeps.innerHTML = ""
    Tdeps.value = 0
    Ready.value = "No Ready Jobs"
    OutPut.innerHTML = `
            <span class="symb">!</span>
            <p>No execution order Generated</p>
        `
    inputpre.value = ""
    inputdep.value = ""
    isFlowGen = false
})

genFlow.addEventListener('click', () => {
    if (allJobs.length === 0) {
        alert("add Jobs first")
        return
    }
    if (allDeps.length === 0) {
        alert("No Dependencies, any job can be done first")
    }
    g = Graph()
    allDeps.forEach(pair => {
        g.AddDependencies(pair[1], pair[0])
    })
    let output = g.topoSort()
    if (output.isValid) {
        let first = true
        OutPut.innerText = ""
        const ord = output.FOrder
        ord.forEach(elem => {
            if (first) {
                let order = allJobs[elem]
                let para = document.createElement('p')
                para.innerText = order
                OutPut.appendChild(para)
                Ready.value = order
                first = false
            }
            else {
                let order = allJobs[elem]
                let para = document.createElement('p')
                para.innerText = order
                let arrow = document.createElement('p')
                arrow.innerText = " → "
                OutPut.appendChild(arrow)
                OutPut.appendChild(para)
            }
        })
        isFlowGen = true
    }
    else {
        alert("CYCLE DETECTED !")
        OutPut.innerHTML = `
            <span class="symb">!</span>
            <p>Cycle detected! No valid workflow exists.</p>
        `
        isFlowGen = false
        Ready.value = "No Ready Jobs"
    }
})