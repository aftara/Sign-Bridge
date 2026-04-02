/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Translate } from './pages/Translate';
import { Emergency } from './pages/Emergency';
import { Contacts } from './pages/Contacts';
import { Location } from './pages/Location';
import { Settings } from './pages/Settings';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Translate />} />
          <Route path="emergency" element={<Emergency />} />
          <Route path="contacts" element={<Contacts />} />
          <Route path="location" element={<Location />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

