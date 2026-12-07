import { useState } from 'react';

function DraftHero({ onAddSubmission }) {
  const [form, setForm] = useState({
    name: '',
    role: '',
    faction: '',
    level: '',
  });

  const [errors, setErrors] = useState({
    name: '',
    role: '',
    faction: '',
    level: '',
  });

  function handleSubmit(event) {
    event.preventDefault();

    // required fields check
    if (!form.name || !form.role || !form.faction || !form.level) {
      setErrors({
        name: !form.name ? 'Name is required' : '',
        role: !form.role ? 'Role is required' : '',
        faction: !form.faction ? 'Faction is required' : '',
        level: !form.level ? 'Level is required' : '',
      });
      return;
    }

    const numericLevel = Number(form.level);

    if (Number.isNaN(numericLevel)) {
      setErrors(prevErrors => ({
        ...prevErrors,
        level: 'Level must be a number',
      }));
      return;
    }

    if (numericLevel < 1 || numericLevel > 100) {
      setErrors(prevErrors => ({
        ...prevErrors,
        level: 'Level must be between 1 and 100',
      }));
      return;
    }

    console.log('Hero Drafted!', form);
    onAddSubmission(form);

    // clear form and errors after successful submit
    setForm({
      name: '',
      role: '',
      faction: '',
      level: '',
    });

    setErrors({
      name: '',
      role: '',
      faction: '',
      level: '',
    });
  }

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label htmlFor="hero-name">Hero name</label>
        <input
          id="hero-name"
          type="text"
          value={form.name}
          onChange={e =>
            setForm(prevForm => ({
              ...prevForm,
              name: e.target.value,
            }))
          }
        />
        {errors.name && <p style={{ color: 'red' }}>{errors.name}</p>}

        <label htmlFor="hero-role">Hero role</label>
        <input
          id="hero-role"
          type="text"
          value={form.role}
          onChange={e =>
            setForm(prevForm => ({
              ...prevForm,
              role: e.target.value,
            }))
          }
        />
        {errors.role && <p style={{ color: 'red' }}>{errors.role}</p>}

        <label htmlFor="hero-faction">Hero faction</label>
        <input
          id="hero-faction"
          type="text"
          value={form.faction}
          onChange={e =>
            setForm(prevForm => ({
              ...prevForm,
              faction: e.target.value,
            }))
          }
        />
        {errors.faction && <p style={{ color: 'red' }}>{errors.faction}</p>}

        <label htmlFor="hero-level">Hero level</label>
        <input
          id="hero-level"
          type="number"
          value={form.level}
          onChange={e =>
            setForm(prevForm => ({
              ...prevForm,
              level: e.target.value,
            }))
          }
        />
        {errors.level && <p style={{ color: 'red' }}>{errors.level}</p>}

        <p>Current hero: {form.name || '???'}</p>
        <p>Current faction: {form.faction || '???'}</p>
        <p>Current role: {form.role || '???'}</p>
        <p>Current level: {form.level || '???'}</p>
      </div>

      <button type="submit">Submit hero report</button>
    </form>
  );
}

export default DraftHero;