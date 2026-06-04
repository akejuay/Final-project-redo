import { faArrowRight, faChartSimple, faCheck, faFileArchive, faUserLock } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'

function Home() {
    return (
        <>
            <header className='max-w-7xl mx-auto py-32 flex gap-16 items-center'>
                <aside className='w-1/2'>
                    <h2 className='text-5xl tracking-[0.05rem] mb-8 font-bold'>Create Professional <span className='text-purple-600'>Invoices & Receipt</span> In Minutes</h2>
                    <p className='text-lg mb-8'>The simplest way to create, send and manage invoices and receipt for your business - all in on place</p>
                    <div className='flex gap-4 items-center mb-12'>
                        <button className='bg-purple-600 text-white py-2.5 px-4 rounded-md cursor-pointer'>Get Started Free <FontAwesomeIcon icon={faArrowRight} /></button>
                        <button className='border py-2 px-4 rounded-md cursor-pointer'>View Pricing</button>
                    </div>
                    <div className='grid grid-cols-3 gap-7'>
                        <Benefits benefits={"No credit card required"} />
                        <Benefits benefits={"100% secure & free"} />
                        <Benefits benefits={"Cancel anytime"} />
                        <Benefits benefits={"Mobile friendly"} />
                        <Benefits benefits={"Professional templates"} />
                        <Benefits benefits={"PDF downloads"} />
                    </div>
                </aside>

                <aside className='w-1/2 shadow-2xl px-7 py-8 rounded-3xl'>
                    <div className='flex justify-between items-center bg-gray-200 py-2 px-6 rounded-full mb-2'>
                        <h4 className='font-medium text-lg'>Date  <span className='font-normal text-[0.9rem]'>01 Aug, 2025</span></h4>
                        <h4 className='font-medium text-lg'>Invoice <span className='font-normal text-[0.9rem]'>#INV-23012</span></h4>
                    </div>
                    <div className='flex items-center gap-4 mb-2'>
                        <div className='bg-gray-200 py-3 px-6 rounded-3xl w-1/2'>
                            <h5 className='mb-2 font-medium'>To</h5>
                            <p className='font-medium'>Company Name</p>
                            <p className='text-[0.9rem]'>Company Address</p>
                            <p className='text-[0.9rem]'>City, Country</p>
                            <p className='text-[0.9rem]'>+234 907 334 5490</p>
                        </div>

                        <div className='bg-gray-200 py-3 px-6 rounded-3xl w-1/2'>
                            <h5 className='mb-2 font-medium'>From</h5>
                            <p className='font-medium'>Panda, Inc</p>
                            <p className='text-[0.9rem]'>Business Address</p>
                            <p className='text-[0.9rem]'>Lagos, Nigeria</p>
                            <p className='text-[0.9rem]'>+234 907 334 5490</p>
                        </div>
                    </div>

                    <div className='bg-purple-300/40 py-2 px-6 mb-2 rounded-full'>
                        <p className='text-gray-500 font-medium'><span className='text-pink-600 font-bold'>$4,950.00</span> dues on 01 Aug, 2025</p>
                    </div>

                    <div className='bg-gray-200 py-3 px-6 rounded-3xl mb-2'>
                        {/* TABLE TITLE */}
                        <div className='grid grid-cols-[2fr_1fr_1fr_1fr] font-bold'>
                            <h5>Service</h5>
                            <h5>Qty</h5>
                            <h5>Rate</h5>
                            <h5>Line total</h5>
                        </div>

                        {/* LINE STYLE */}
                        <div className='h-0.5 my-4 w-full bg-white'></div>

                        <div className='grid grid-cols-[2fr_1fr_1fr_1fr] items-center text-gray-500'>
                            <div>
                                <h5 className='font-bold text-black'>Service name</h5>
                                <p className='text-gray-500'>Description</p>
                            </div>
                            <h5>2</h5>
                            <h5 className='font-medium'>$100.00</h5>
                            <h5 className='font-medium'>$200.00</h5>
                        </div>


                        <div className='h-0.5 my-4 w-full bg-white'></div>

                        <div className='grid grid-cols-[2fr_1fr_1fr_1fr] items-center text-gray-500'>
                            <div>
                                <h5 className='font-bold text-black'>Service name</h5>
                                <p className='text-gray-500'>Description</p>
                            </div>
                            <h5>2</h5>
                            <h5 className='font-medium'>$100.00</h5>
                            <h5 className='font-medium'>$200.00</h5>
                        </div>
                    </div>
                </aside>
            </header>

            <section className='py-32 bg-gray-200/70'>
                <div className='max-w-7xl mx-auto'>
                    <h1 className='text-2xl mb-4 text-center font-bold'>Powerful Features for Your Business</h1>
                    <p className='text-center text-gray-600 mb-8'>OLLY+ provides all the tools to create professional invoices and receipt, manage clients and track payments.</p>
                    <div className='grid grid-cols-3 gap-8'>
                        <Card head={"Professional Documents"} bio={"Create beautiful invoices and receipts with customizable templates that reflect your brand."} icon={faFileArchive} />
                        <Card head={"Client Management"} bio={"Easily add, edit and organise client information for quick access when creating documents."} icon={faUserLock} />
                        <Card head={"Reports & Analytics"} bio={"Track your income, outstanding invoices and business performance with detailed resports."} icon={faChartSimple} />
                    </div>
                </div>
            </section>
        </>
    )
}

function Benefits({ benefits }) {
    return (
        <div>
            <p><FontAwesomeIcon icon={faCheck} className='text-green-500' />{benefits}</p>
        </div>
    )
}

function Card({ head, bio, icon }) {
    return (
        <div className='bg-white px-8 py-8 shadow-2xl rounded-2xl'>
            <FontAwesomeIcon icon={icon} className='text-purple-600 text-4xl bg-purple-200/90 rounded-lg px-4 py-4 mb-4' />
            <h2 className='font-bold text-xl mb-2'>{head}</h2>
            <p className='text-gray-600 font-medium'>{bio}</p>
        </div>
    )
}

export default Home