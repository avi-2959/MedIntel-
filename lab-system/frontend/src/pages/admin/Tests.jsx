import { useEffect, useState } from 'react'
import api from '../../utils/api'
import { Search, FlaskConical, CheckCircle, XCircle, Plus, X } from 'lucide-react'

export default function AdminTests() {
  const [tests, setTests] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('All')
  const [toggling, setToggling] = useState(null)
  
  // Add Test Modal State
  const [showAddModal, setShowAddModal] = useState(false)
  const [newTest, setNewTest] = useState({ name: '', code: '', category: 'Haematology', price: '', preparation: '', description: '' })
  const [adding, setAdding] = useState(false)

  const categoriesList = ['Haematology', 'Biochemistry', 'Microbiology', 'Immunology', 'Hormones', 'Urine', 'Cardiac', 'Diabetes']
  const filterCategories = ['All', ...categoriesList]

  useEffect(() => {
    api.get('/tests/admin/all')
      .then(r => setTests(r.data))
      .catch(err => console.error(err))
      .finally(() => setLoading(false))
  }, [])

  const toggleAvailability = async (testId) => {
    setToggling(testId)
    try {
      const response = await api.patch(`/tests/admin/${testId}/availability`)
      setTests(prev => prev.map(t => t._id === testId ? { ...t, isAvailableToday: response.data.isAvailableToday } : t))
    } catch (err) {
      alert('Failed to update availability')
    } finally {
      setToggling(null)
    }
  }

  const handleAddSubmit = async (e) => {
    e.preventDefault()
    setAdding(true)
    try {
      const response = await api.post('/tests/admin', newTest)
      setTests(prev => [response.data, ...prev])
      setShowAddModal(false)
      setNewTest({ name: '', code: '', category: 'Haematology', price: '', preparation: '', description: '' })
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to add test')
    } finally {
      setAdding(false)
    }
  }

  const filtered = tests.filter(t => {
    const matchesSearch = t.name.toLowerCase().includes(search.toLowerCase()) ||
      t.code.toLowerCase().includes(search.toLowerCase())
    const matchesFilter = filter === 'All' || t.category === filter
    return matchesSearch && matchesFilter
  })

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Test Management</h1>
          <p className="text-gray-500 text-sm mt-1">Manage tests and configure their availability for today</p>
        </div>
        <button 
          onClick={() => setShowAddModal(true)}
          className="btn btn-primary whitespace-nowrap flex items-center gap-2 px-4 py-2 bg-lab text-white rounded-lg font-medium hover:bg-lab-dark transition-colors">
          <Plus size={18} /> Add New Test
        </button>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={15} className="absolute left-3 top-2.5 text-gray-400" />
          <input className="input pl-8 w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-lab outline-none" placeholder="Search by name or code…"
            value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1 max-w-full sm:max-w-md lg:max-w-none">
          {filterCategories.map(c => (
            <button key={c} onClick={() => setFilter(c)}
              className={`px-3 py-2 rounded-lg text-xs font-medium capitalize whitespace-nowrap transition-colors ${filter === c ? 'bg-lab text-white' : 'bg-white border border-gray-200 text-gray-600 hover:border-lab'}`}>
              {c}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="space-y-3">{[...Array(5)].map((_, i) => <div key={i} className="h-16 bg-gray-100 rounded-xl animate-pulse" />)}</div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-16 text-gray-400">No tests found</div>
      ) : (
        <div className="card bg-white rounded-xl border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Test Code & Name</th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Category</th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Price</th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Preparation</th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Available Today</th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filtered.map(t => (
                  <tr key={t._id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-blue-50 text-lab flex items-center justify-center flex-shrink-0">
                          <FlaskConical size={16} />
                        </div>
                        <div>
                          <div className="font-semibold text-sm text-gray-900">{t.name}</div>
                          <div className="text-xs text-gray-400 font-mono">{t.code}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-sm text-gray-600">{t.category}</td>
                    <td className="px-5 py-4 text-sm font-medium text-gray-900">₹{t.price}</td>
                    <td className="px-5 py-4 text-xs text-gray-500 truncate max-w-xs">{t.preparation || 'No special prep'}</td>
                    <td className="px-5 py-4">
                      <span className={`inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-full ${t.isAvailableToday !== false ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
                        {t.isAvailableToday !== false ? (
                          <>
                            <CheckCircle size={12} /> Yes
                          </>
                        ) : (
                          <>
                            <XCircle size={12} /> No
                          </>
                        )}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <button
                        onClick={() => toggleAvailability(t._id)}
                        disabled={toggling === t._id}
                        className={`text-xs font-semibold px-3 py-1.5 rounded-lg border transition-all ${
                          t.isAvailableToday !== false
                            ? 'border-red-200 text-red-600 hover:bg-red-50'
                            : 'border-green-200 text-green-600 hover:bg-green-50'
                        } disabled:opacity-50`}
                      >
                        {toggling === t._id ? 'Updating...' : t.isAvailableToday !== false ? 'Remove' : 'Make Available'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Add Test Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-md overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-200">
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-gray-50/50">
              <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                <FlaskConical size={20} className="text-lab" /> Add New Test
              </h2>
              <button onClick={() => setShowAddModal(false)} className="text-gray-400 hover:text-gray-600">
                <X size={20} />
              </button>
            </div>
            
            <form onSubmit={handleAddSubmit} className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5 col-span-2">
                  <label className="text-sm font-medium text-gray-700">Test Name *</label>
                  <input required value={newTest.name} onChange={e => setNewTest({...newTest, name: e.target.value})} 
                    className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-lab/20 focus:border-lab" placeholder="e.g. Complete Blood Count" />
                </div>
                
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-gray-700">Code *</label>
                  <input required value={newTest.code} onChange={e => setNewTest({...newTest, code: e.target.value})} 
                    className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-lab/20 focus:border-lab" placeholder="e.g. CBC001" />
                </div>

                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-gray-700">Price (₹) *</label>
                  <input required type="number" min="0" value={newTest.price} onChange={e => setNewTest({...newTest, price: e.target.value})} 
                    className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-lab/20 focus:border-lab" placeholder="e.g. 500" />
                </div>

                <div className="space-y-1.5 col-span-2">
                  <label className="text-sm font-medium text-gray-700">Category *</label>
                  <select required value={newTest.category} onChange={e => setNewTest({...newTest, category: e.target.value})} 
                    className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-lab/20 focus:border-lab bg-white">
                    {categoriesList.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>

                <div className="space-y-1.5 col-span-2">
                  <label className="text-sm font-medium text-gray-700">Preparation</label>
                  <input value={newTest.preparation} onChange={e => setNewTest({...newTest, preparation: e.target.value})} 
                    className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-lab/20 focus:border-lab" placeholder="e.g. Fasting for 12 hours" />
                </div>

                <div className="space-y-1.5 col-span-2">
                  <label className="text-sm font-medium text-gray-700">Description</label>
                  <textarea rows="2" value={newTest.description} onChange={e => setNewTest({...newTest, description: e.target.value})} 
                    className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-lab/20 focus:border-lab resize-none" placeholder="Brief description of the test..." />
                </div>
              </div>

              <div className="pt-4 flex gap-3">
                <button type="button" onClick={() => setShowAddModal(false)} 
                  className="flex-1 px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                  Cancel
                </button>
                <button type="submit" disabled={adding} 
                  className="flex-1 px-4 py-2 text-sm font-medium text-white bg-lab rounded-lg hover:bg-lab-dark transition-colors disabled:opacity-70 flex items-center justify-center gap-2">
                  {adding ? 'Adding...' : <><Plus size={16} /> Add Test</>}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
