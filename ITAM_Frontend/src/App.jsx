import React, { useState, useEffect } from 'react';
import { RefreshCcw, Briefcase, Users, Plus, Trash2, Edit, X, Zap, Loader2, Save } from 'lucide-react';

const API_URL = 'https://localhost:7001';

// ----------------------------------------------------------------------
// FORMULARIO PARA ACTIVOS (AssetForm)
// ----------------------------------------------------------------------
const AssetForm = ({ asset = null, onSuccess, onClose }) => {
    const isEdit = !!asset;
    const [formData, setFormData] = useState({
        name: asset?.name || '',
        serialNumber: asset?.serialNumber || '',
        status: asset?.status || 'Disponible',
    });
    const [isSaving, setIsSaving] = useState(false);
    const [formError, setFormError] = useState(null);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        setFormError(null);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSaving(true);
        setFormError(null);

        const payload = { ...formData };

        try {
            const endpoint = isEdit ? `${API_URL}/api/Assets/${asset.id}` : `${API_URL}/api/Assets`;
            const method = isEdit ? 'PUT' : 'POST';

            const response = await fetch(endpoint, {
                method: method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.title || `Error ${response.status}: No se pudo guardar el activo.`);
            }

            onSuccess();
            onClose();

        } catch (error) {
            console.error("Error al guardar activo:", error);
            setFormError(error.message || "Error de red o del servidor al guardar.");
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex flex-col">
                <label htmlFor="name" className="text-sm font-medium text-gray-700">Nombre del Activo</label>
                <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className= "mt-1 p-2 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 transition duration-150"
                />
            </div>
            <div className="flex flex-col">
                <label htmlFor="serialNumber" className="text-sm font-medium text-gray-700">Número de Serie</label>
                <input
                    type="text"
                    id="serialNumber"
                    name="serialNumber"
                    value={formData.serialNumber}
                    onChange={handleChange}
                    required
                    className="mt-1 p-2 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 transition duration-150"
                />
            </div>
            <div className="flex flex-col">
                <label htmlFor="status" className="text-sm font-medium text-gray-700">Estado</label>
                <select
                    id="status"
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                    required
                    className="mt-1 p-2 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 transition duration-150 bg-white"
                >
                    <option value="Disponible">Disponible</option>
                    <option value="Asignado">Asignado</option>
                    <option value="En Reparación">En Reparación</option>
                    <option value="Baja">Baja</option>
                </select>
            </div>

            {formError && (
                <div className="p-3 bg-red-100 border border-red-400 text-red-700 rounded-lg text-sm" role="alert">
                    {formError}
                </div>
            )}

            <div className="pt-4 flex justify-end space-x-3">
                <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2 text-sm font-medium text-gray-900 bg-gray-100 rounded-lg hover:bg-gray-200 transition duration-150"
                >
                    Cancelar
                </button>
                <button
                    type="submit"
                    disabled={isSaving}
                    className="px-4 py-2 text-sm font-medium text-white bg-green-600 rounded-lg transition duration-150 flex items-center"
                >
                    {isSaving ? <Loader2 size={18} className="animate-spin mr-2" /> : <Save size={18} className="mr-2" />}
                    {isEdit ? 'Guardar Cambios' : 'Crear Activo'}
                </button>
            </div>
        </form>
    );
};

// ----------------------------------------------------------------------
// FORMULARIO PARA EMPLEADOS (EmployeeForm)
// ----------------------------------------------------------------------
const EmployeeForm = ({ employee = null, onSuccess, onClose }) => {
    const isEdit = !!employee;
    const [formData, setFormData] = useState({
        firstName: employee?.firstName || '',
        lastName: employee?.lastName || '',
        cedula: employee?.cedula || '',
        email: employee?.email || '',
        department: employee?.department || 'IT',
    });
    const [isSaving, setIsSaving] = useState(false);
    const [formError, setFormError] = useState(null);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        setFormError(null);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSaving(true);
        setFormError(null);

        const payload = { ...formData };

        try {
            const endpoint = isEdit ? `${API_URL}/api/Employees/${employee.id}` : `${API_URL}/api/Employees`;
            const method = isEdit ? 'PUT' : 'POST';

            const response = await fetch(endpoint, {
                method: method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.title || `Error ${response.status}: No se pudo guardar el empleado.`);
            }

            onSuccess();
            onClose();

        } catch (error) {
            console.error("Error al guardar empleado:", error);
            setFormError(error.message || "Error de red o del servidor al guardar.");
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex flex-col">
                <label htmlFor="firstName" className="text-sm font-medium text-gray-700">Nombre</label>
                <input
                    type="text"
                    id="firstName"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    required
                    className="mt-1 p-2 border border-gray-300 rounded-lg"
                />
            </div>
            <div className="flex flex-col">
                <label htmlFor="lastName" className="text-sm font-medium text-gray-700">Apellido</label>
                <input
                    type="text"
                    id="lastName"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    required
                    className="mt-1 p-2 border border-gray-300 rounded-lg"
                />
            </div>

            <div className="flex flex-col">
                <label htmlFor="cedula" className="text-sm font-medium text-gray-700">Cédula</label>
                <input
                    type="text"
                    id="cedula"
                    name="cedula"
                    value={formData.cedula}
                    onChange={handleChange}
                    required
                    className="mt-1 p-2 border border-gray-300 rounded-lg"
                />
            </div>

            <div className="flex flex-col">
                <label htmlFor="email" className="text-sm font-medium text-gray-700">Email</label>
                <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="mt-1 p-2 border border-gray-300 rounded-lg"
                />
            </div>
            <div className="flex flex-col">
                <label htmlFor="department" className="text-sm font-medium text-gray-700">Departamento</label>
                <select
                    id="department"
                    name="department"
                    value={formData.department}
                    onChange={handleChange}
                    required
                    className="mt-1 p-2 border border-gray-300 rounded-lg"
                >
                    <option value="IT">IT</option>
                    <option value="Ventas">Ventas</option>
                    <option value="Marketing">Marketing</option>
                    <option value="RRHH">RRHH</option>
                    <option value="Finanzas">Finanzas</option>
                </select>
            </div>

            {formError && (
                <div className="p-3 bg-red-100 border border-red-400 text-red-700 rounded-lg text-sm" role="alert">
                    {formError}
                </div>
            )}

            <div className="pt-4 flex justify-end space-x-3">
                <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2 text-sm font-medium text-gray-900 bg-gray-100 rounded-lg hover:bg-gray-200 transition duration-150"
                >
                    Cancelar
                </button>
                <button
                    type="submit"
                    disabled={isSaving}
                    className="px-4 py-2 text-sm font-medium text-white bg-green-600 rounded-lg transition duration-150 flex items-center"
                >
                    {isSaving ? <Loader2 size={18} className="animate-spin mr-2" /> : <Save size={18} className="mr-2" />}
                    {isEdit ? 'Guardar Cambios' : 'Crear Empleado'}
                </button>
            </div>
        </form>
    );
};

// ----------------------------------------------------------------------
// FORMULARIO DE ASIGNACIÓN (AssignmentForm)
// ----------------------------------------------------------------------
const AssignmentForm = ({ asset, employees, onSuccess, onClose }) => {
    const [selectedEmployeeId, setSelectedEmployeeId] = useState('');
    const [isSaving, setIsSaving] = useState(false);
    const [formError, setFormError] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSaving(true);
        setFormError(null);

        if (!selectedEmployeeId) {
            setFormError('Debe seleccionar un empleado para la asignación.');
            setIsSaving(false);
            return;
        }

        const endpoint = `${API_URL}/api/Assets/${asset.id}/Assign/${selectedEmployeeId}`;
        try {
            const response = await fetch(endpoint, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.title || `Error ${response.status}: No se pudo asignar el activo.`);
            }

            onSuccess();
            onClose();

        } catch (error) {
            console.error("Error al asignar activo:", error);
            setFormError(error.message || "Error de red o del servidor al asignar.");
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <p className="text-gray-600">Activo a asignar: <span className="font-semibold text-indigo-600">{asset.name}</span></p>

            <div className="flex flex-col">
                <label htmlFor="employeeId" className="text-sm font-medium text-gray-700">Seleccionar Empleado</label>
                <select
                    id="employeeId"
                    name="employeeId"
                    value={selectedEmployeeId}
                    onChange={(e) => { setSelectedEmployeeId(e.target.value); setFormError(null); }}
                    required
                    className="mt-1 p-2 border border-gray-300 rounded-lg"
                >
                    <option value="">-- Seleccionar Empleado --</option>
                    {employees.filter(e => e.id !== asset.employeeId).map(employee => (
                        <option key={employee.id} value={employee.id}>
                            {employee.firstName} {employee.lastName} ({employee.department})
                        </option>
                    ))}
                </select>
            </div>

            {formError && (
                <div className="p-3 bg-red-100 border border-red-400 text-red-700 rounded-lg text-sm" role="alert">
                    {formError}
                </div>
            )}

            <div className="pt-4 flex justify-end space-x-3">
                <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition duration-150"
                >
                    Cancelar
                </button>
                <button
                    type="submit"
                    disabled={isSaving}
                    className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition duration-150 disabled:bg-indigo-400 flex items-center"
                >
                    {isSaving ? <Loader2 size={18} className="animate-spin mr-2" /> : <Save size={18} className="mr-2" />}
                    Asignar
                </button>
            </div>
        </form>
    );
};

// ----------------------------------------------------------------------
// FORMULARIO DE DESASIGNACIÓN (UnassignForm)
// ----------------------------------------------------------------------
const UnassignForm = ({ asset, onSuccess, onClose }) => {
    const [isSaving, setIsSaving] = useState(false);
    const [formError, setFormError] = useState(null);

    const isAssigned = asset.employeeId != null;

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSaving(true);
        setFormError(null);

        if (!isAssigned) {
            setFormError('El activo no está asignado a ningún empleado.');
            setIsSaving(false);
            return;
        }

        const endpoint = `${API_URL}/api/Assets/${asset.id}/Unassign`;
        try {
            const response = await fetch(endpoint, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.title || `Error ${response.status}: No se pudo desasignar el activo.`);
            }

            onSuccess();
            onClose();

        } catch (error) {
            console.error("Error al desasignar activo:", error);
            setFormError(error.message || "Error de red o del servidor al desasignar.");
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <p className="text-gray-600">
                Activo a desasignar: <span className="font-semibold text-red-600">{asset.name}</span>
            </p>
            {isAssigned ? (
                <p className="text-gray-600">
                    Actualmente asignado a: <span className="font-semibold">{asset.assignedTo}</span>. ¿Desea desasignarlo?
                </p>
            ) : (
                <p className="text-gray-600">Este activo no está asignado a ningún empleado.</p>
            )}

            {formError && (
                <div className="p-3 bg-red-100 border border-red-400 text-red-700 rounded-lg text-sm" role="alert">
                    {formError}
                </div>
            )}

            <div className="pt-4 flex justify-end space-x-3">
                <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2 text-sm font-medium text-gray-900 bg-gray-100 rounded-lg hover:bg-gray-200 transition duration-150"
                >
                    Cancelar
                </button>
                <button
                    type="submit"
                    disabled={isSaving || !isAssigned}
                    className="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-lg hover:bg-red-700 transition duration-150 disabled:bg-red-400 flex items-center"
                >
                    {isSaving ? <Loader2 size={18} className="animate-spin mr-2" /> : <Save size={18} className="mr-2" />}
                    {isAssigned ? 'Desasignar' : 'No Aplicable'}
                </button>
            </div>
        </form>
    );
};

// ----------------------------------------------------------------------
//CONFIRMACIÓN DE ELIMINACIÓN (ConfirmDelete)
// ----------------------------------------------------------------------
const ConfirmDelete = ({ itemType, item, onSuccess, onClose }) => {
    const [isDeleting, setIsDeleting] = useState(false);
    const [deleteError, setDeleteError] = useState(null);

    const handleDelete = async () => {
        setIsDeleting(true);
        setDeleteError(null);

        const id = item.id;
        let endpoint = '';
        if (itemType === 'asset') {
            endpoint = `${API_URL}/api/Assets/${id}`;
        } else if (itemType === 'employee') {
            endpoint = `${API_URL}/api/Employees/${id}`;
        }

        try {
            const response = await fetch(endpoint, {
                method: 'DELETE',
            });

            if (!response.ok) {
                let errorMessage = `Error ${response.status}: No se puede eliminar empleado con activo asignado.`;
                try {
                    const errorData = await response.json();
                    if (errorData.message) {
                    errorMessage = errorData.title || errorMessage;
                    }
                } catch (parseError) {
                    console.warn("Could not parse error response:", parseError);
                }
                throw new Error(errorMessage);
            }

            onSuccess();
            onClose();

        } catch (error) {
            console.error(`Error al eliminar ${itemType}:`, error);
            setDeleteError(error.message || "Error de red o del servidor al eliminar.");
        } finally {
            setIsDeleting(false);
        }
    };

    const getItemName = () => {
        if (itemType === 'asset') {
            return item.name;
        } else if (itemType === 'employee') {
            return `${item.firstName} ${item.lastName}`;
        }
        return 'este elemento';
    };

    return (
        <div className="space-y-6">
            <p className="text-gray-700">
                ¿Estás seguro que deseas eliminar permanentemente <span className="font-bold text-red-600">{getItemName()}</span>?
                Esta acción no se puede deshacer.
            </p>

            {deleteError && (
                <div className="p-3 bg-red-100 border border-red-400 text-red-700 rounded-lg text-sm" role="alert">
                    {deleteError}
                </div>
            )}

            <div className="pt-4 flex justify-end space-x-3">
                <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition duration-150"
                >
                    Cancelar
                </button>
                <button
                    type="button"
                    onClick={handleDelete}
                    disabled={isDeleting}
                    className="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-lg hover:bg-red-700 transition duration-150 disabled:bg-red-400 flex items-center"
                >
                    {isDeleting ? <Loader2 size={18} className="animate-spin mr-2" /> : <Trash2 size={18} className="mr-2" />}
                    {isDeleting ? 'Eliminando...' : 'Sí, Eliminar'}
                </button>
            </div>
        </div>
    );
};

// ----------------------------------------------------------------------
// 5. COMPONENTE PRINCIPAL DE LA APLICACIÓN (App)
// ----------------------------------------------------------------------
const App = () => {
    const [activeTab, setActiveTab] = useState('assets'); // 'assets' o 'employees'
    const [assets, setAssets] = useState([]);
    const [employees, setEmployees] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);

    // Estado para el Modal
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [modalType, setModalType] = useState(null); // 'add-asset', 'edit-asset', 'add-employee', 'edit-employee', 'confirm-delete-asset', 'confirm-delete-employee', 'assign-asset'
    const [modalData, setModalData] = useState(null);

    // Función de cierre del modal
    const handleClose = () => {
        setIsModalOpen(false);
        setModalType(null);
        setModalData(null);
    };

    // Función de apertura genérica para el modal
    const handleOpenModal = (type, data = null) => {
        setModalType(type);
        setModalData(data);
        setIsModalOpen(true);
    };

    // ------------------------------------------------------------------
    // MANEJO DE DATOS (Fetch)
    // ------------------------------------------------------------------
    const fetchAssets = async () => {
        setIsLoading(true);
        setError(null);
        try {
            const response = await fetch(`${API_URL}/api/Assets`);
            if (!response.ok) throw new Error('No se pudo cargar la lista de activos.');
            const data = await response.json();
            setAssets(data);
        } catch (e) {
            console.error("Error fetching assets:", e);
            setError('Error al cargar activos. Por favor, asegúrese de que el backend está corriendo en https://localhost:7001.');
        } finally {
            setIsLoading(false);
        }
    };

    const fetchEmployees = async () => {
        setIsLoading(true);
        setError(null);
        try {
            const response = await fetch(`${API_URL}/api/Employees`);
            if (!response.ok) throw new Error('No se pudo cargar la lista de empleados.');
            const data = await response.json();
            setEmployees(data);
        } catch (e) {
            console.error("Error fetching employees:", e);
            setError('Error al cargar empleados. Por favor, asegúrese de que el backend está corriendo en https://localhost:7001.');
        } finally {
            setIsLoading(false);
        }
    };

    // Función de carga de datos basada en la pestaña activa
    const loadData = () => {
        if (activeTab === 'assets') {
            fetchAssets();
        } else {
            fetchEmployees();
        }
    };

    // Cargar datos al inicio y al cambiar de pestaña
    useEffect(() => {
        loadData();
    }, [activeTab]); // Dependencia: activeTab


    // ------------------------------------------------------------------
    // RENDERIZADO DE TABLA DE ACTIVOS
    // ------------------------------------------------------------------
    const renderAssetsTable = () => {
        // Enriquecer activos con el nombre del empleado asignado
        const assetsWithEmployee = assets.map(asset => {
            const assignedEmployee = employees.find(emp => emp.id === asset.employeeId);
            return {
                ...asset,
                assignedTo: assignedEmployee ? `${assignedEmployee.firstName} ${assignedEmployee.lastName}` : 'N/A'
            };
        });

        return (
            <div className="overflow-x-auto bg-white rounded-xl shadow-lg">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Activo</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Serie</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Estado</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Asignado a</th>
                            <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Acciones</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {assetsWithEmployee.length > 0 ? (
                            assetsWithEmployee.map((asset) => (
                                <tr key={asset.id} className="hover:bg-indigo-50 transition duration-150">
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{asset.name}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{asset.serialNumber}</td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className={`px-3 inline-flex text-xs leading-5 font-semibold rounded-full ${
                                            asset.status === 'Disponible' ? 'bg-green-100 text-green-800' :
                                            asset.status === 'Asignado' ? 'bg-blue-100 text-blue-800' :
                                            'bg-yellow-100 text-yellow-800'
                                        }`}>
                                            {asset.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                        {asset.assignedTo}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium space-x-2">
                                        {asset.status === 'Disponible' && (
                                            <button
                                                onClick={() => handleOpenModal('assign-asset', asset)}
                                                className="text-indigo-600 hover:text-indigo-900 p-1 rounded-full hover:bg-indigo-100 transition duration-150"
                                                title="Asignar Activo"
                                            >
                                                <Zap size={18} />
                                            </button>
                                        )}
                                        <button
                                            onClick={() => handleOpenModal('unassign-asset', asset)}
                                            className="text-red-600 hover:text-red-900 p-1 rounded-full hover:bg-red-100 transition duration-150"
                                            title="Desasignar Activo"
                                        >
                                            <Zap size={18} />
                                        </button>
                                        <button
                                            onClick={() => handleOpenModal('edit-asset', asset)}
                                            className="text-blue-600 hover:text-blue-900 p-1 rounded-full hover:bg-blue-100 transition duration-150"
                                            title="Editar"
                                        >
                                            <Edit size={18} />
                                        </button>
                                        <button
                                            onClick={() => handleOpenModal('confirm-delete-asset', asset)}
                                            className="text-red-600 hover:text-red-900 p-1 rounded-full hover:bg-red-100 transition duration-150"
                                            title="Eliminar"
                                        >
                                            <Trash2 size={18} />
                                        </button>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="5" className="px-6 py-4 text-center text-gray-500">
                                    No hay activos registrados.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        );
    };

    // ------------------------------------------------------------------
    // RENDERIZADO DE TABLA DE EMPLEADOS
    // ------------------------------------------------------------------
    const renderEmployeesTable = () => {
        // Enriquecer empleados con la cantidad de activos asignados
        const employeesWithAssetCount = employees.map(employee => ({
            ...employee,
            assetCount: assets.filter(asset => asset.employeeId === employee.id).length
        }));

        return (
            <div className="overflow-x-auto bg-white rounded-xl shadow-lg">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nombre</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Departamento</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Activos Asignados</th>
                            <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Acciones</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {employeesWithAssetCount.length > 0 ? (
                            employeesWithAssetCount.map((employee) => (
                                <tr key={employee.id} className="hover:bg-indigo-50 transition duration-150">
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{employee.firstName} {employee.lastName}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{employee.email}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{employee.department}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-gray-700">{employee.assetCount}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium space-x-2">
                                        <button
                                            onClick={() => handleOpenModal('edit-employee', employee)}
                                            className="text-blue-600 hover:text-blue-900 p-1 rounded-full hover:bg-blue-100 transition duration-150"
                                            title="Editar"
                                        >
                                            <Edit size={18} />
                                        </button>
                                        <button
                                            onClick={() => handleOpenModal('confirm-delete-employee', employee)}
                                            className="text-red-600 hover:text-red-900 p-1 rounded-full hover:bg-red-100 transition duration-150"
                                            title="Eliminar"
                                        >
                                            <Trash2 size={18} />
                                        </button>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="5" className="px-6 py-4 text-center text-gray-500">
                                    No hay empleados registrados.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        );
    };

    // ------------------------------------------------------------------
    // RENDERIZADO DEL CONTENIDO DEL MODAL
    // ------------------------------------------------------------------
    const renderModalContent = () => {
        const refreshDataAndClose = () => {
            loadData();
            handleClose();
        };

        switch (modalType) {
            case 'add-asset':
            case 'edit-asset':
                return <AssetForm
                    asset={modalData}
                    onSuccess={loadData}
                    onClose={handleClose}
                />;
            case 'add-employee':
            case 'edit-employee':
                return <EmployeeForm
                    employee={modalData}
                    onSuccess={loadData}
                    onClose={handleClose}
                />;
            case 'assign-asset':
                return <AssignmentForm
                    asset={modalData}
                    employees={employees}
                    onSuccess={loadData}
                    onClose={handleClose}
                />;
            case 'unassign-asset':
                return <UnassignForm
                    asset={modalData}
                    onSuccess={loadData}
                    onClose={handleClose}
                />;
            case 'confirm-delete-asset':
                return <ConfirmDelete
                    itemType="asset"
                    item={modalData}
                    onSuccess={loadData}
                    onClose={handleClose}
                />;
            case 'confirm-delete-employee':
                return <ConfirmDelete
                    itemType="employee"
                    item={modalData}
                    onSuccess={loadData}
                    onClose={handleClose}
                />;
            default:
                return null;
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 font-sans antialiased">
            {/* -------------------- Barra de Navegación -------------------- */}
            <header className="bg-white shadow-md">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
                    <div className="flex items-center space-x-3">
                        <Briefcase className="text-indigo-600" size={32} />
                        <h1 className="p-1.5 text-2xl font-extrabold text-gray-900">
                            ITAM - Gestión de Activos IT
                        </h1>
                    </div>
                    <button
                        onClick={loadData}
                        disabled={isLoading}
                        className="p-2 bg-gray-100 text-gray-600 rounded-full hover:bg-gray-200 transition duration-150 flex items-center shadow-sm disabled:opacity-50"
                        title="Refrescar Datos"
                    >
                        <RefreshCcw size={20} className={isLoading ? 'animate-spin' : ''} />
                    </button>
                </div>
            </header>

            {/* -------------------- Contenido Principal -------------------- */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

                {/* --- Selector de Pestañas --- */}
                <div className="border-b border-gray-200 mb-8">
                    <nav className="-mb-px flex space-x-8" aria-label="Tabs">
                        <button
                            onClick={() => setActiveTab('assets')}
                            className={`bg-gray-300 py-2 px-1 text-sm font-medium border-b-2 transition duration-150 ease-in-out flex items-center space-x-2 ${
                                activeTab === 'assets'
                                    ? 'border-indigo-500 text-indigo-600'
                                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                            }`}
                        >
                            <Briefcase size={20} />
                            <span>Activos ({assets.length})</span>
                        </button>
                        <button
                            onClick={() => setActiveTab('employees')}
                            className={`bg-gray-300 py-2 px-1 text-sm font-medium border-b-2 transition duration-150 ease-in-out flex items-center space-x-2 ${
                                activeTab === 'employees'
                                    ? 'border-indigo-500 text-indigo-600'
                                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                            }`}
                        >
                            <Users size={20} />
                            <span>Empleados ({employees.length})</span>
                        </button>
                    </nav>
                </div>

                {/* --- Botón de Acción --- */}
                <div className="flex justify-end mb-6">
                    {activeTab === 'assets' && (
                        <button 
                            onClick={() => handleOpenModal('add-asset')}
                            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-lg shadow-sm text-white bg-green-600 transition duration-150"
                        >
                            <Plus size={20} className="mr-2" />
                            Añadir Nuevo Activo
                        </button>
                    )}
                    {activeTab === 'employees' && (
                        <button
                            onClick={() => handleOpenModal('add-employee')}
                            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-lg shadow-sm text-white bg-green-600 transition duration-150"
                        >
                            <Plus size={20} className="mr-2" />
                            Añadir Nuevo Empleado
                        </button>
                    )}
                </div>

                {/* --- Contenido de la Pestaña --- */}
                {error && (
                    <div className="p-4 mb-6 bg-red-100 border border-red-400 text-red-700 rounded-lg text-sm" role="alert">
                        <p className="font-bold">Error de Conexión:</p>
                        <p>{error}</p>
                    </div>
                )}

                {isLoading && (
                    <div className="flex items-center justify-center p-8 bg-white rounded-xl shadow-lg">
                        <Loader2 size={24} className="animate-spin text-indigo-600 mr-3" />
                        <span className="text-lg text-indigo-600 font-medium">Cargando datos...</span>
                    </div>
                )}

                {!isLoading && !error && (
                    <>
                        {activeTab === 'assets' && renderAssetsTable()}
                        {activeTab === 'employees' && renderEmployeesTable()}
                    </>
                )}


                {/* -------------------- Modal -------------------- */}
                {isModalOpen && (
                    <div className="fixed inset-0 bg-gray-900 bg-opacity-75 flex items-center justify-center p-4 z-50 transition-opacity duration-300">
                        <div className="bg-white p-6 rounded-xl shadow-2xl w-full max-w-lg transform scale-100 transition-transform duration-300">
                            <div className="flex justify-between items-center border-b pb-3 mb-4">
                                <h3 className="text-xl font-bold text-gray-900">
                                    {modalType === 'add-asset' && 'Añadir Activo'}
                                    {modalType === 'edit-asset' && 'Editar Activo'}
                                    {modalType === 'add-employee' && 'Añadir Empleado'}
                                    {modalType === 'edit-employee' && 'Editar Empleado'}
                                    {modalType && modalType.startsWith('confirm-delete') && 'Confirmar Eliminación'}
                                    {modalType === 'assign-asset' && 'Asignar Activo'}
                                </h3>
                                <button onClick={handleClose} className="text-gray-400 hover:text-gray-600 p-1 rounded-full hover:bg-gray-100">
                                    <X size={24} />
                                </button>
                            </div>
                            {renderModalContent()}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default App;